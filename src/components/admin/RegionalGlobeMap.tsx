import { useEffect, useMemo, useRef, useState } from 'react';
import { geoBounds, geoContains, geoGraticule10, geoOrthographic, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import worldAtlas from 'world-atlas/countries-110m.json';
import { ArrowUpRight, Compass, MapPin, Plus, RotateCcw } from 'lucide-react';
import {
  findCountryByNameOrCode,
  resolveGeoForRecord,
  TARGET_REGIONS,
  type TargetRegion,
} from '../../data/countries';
import type { LeadRecord } from '../../lib/leadCapture';
import type { CampaignRecord } from '../../lib/adminStore';

interface CountryProps {
  name?: string;
}

interface LandDot {
  lon: number;
  lat: number;
  region: TargetRegion;
  countryName: string;
}

type LiveMarkerKind = 'lead' | 'call' | 'client';

interface LiveGlobeMarker {
  id: string;
  kind: LiveMarkerKind;
  title: string;
  subtitle: string;
  country: string;
  region: TargetRegion;
  coords: [number, number]; // [lng, lat]
  valueLabel: string;
  lead?: LeadRecord;
  campaign?: CampaignRecord;
}

const REGION_FOCUS_ROTATION: Record<TargetRegion, [number, number]> = {
  'North America': [98, -38],
  'Latin America': [62, 14],
  'UK & Europe': [-10, -48],
  'Gulf & MENA': [-46, -24],
  'Asia-Pacific': [-102, -22],
  Africa: [-20, -2],
  Global: [104.99, -39.73],
};

function mapCountryAndCoordsToRegion(countryName: string, lon: number, lat: number): TargetRegion {
  const known = findCountryByNameOrCode(countryName);
  if (known) return known.region;

  const name = countryName.toLowerCase();
  if (name.includes('united states') || name === 'canada' || name === 'mexico' || name === 'greenland') {
    return 'North America';
  }
  if (name.includes('united kingdom') || name.includes('bosnia') || name.includes('macedonia') || name.includes('czech')) {
    return 'UK & Europe';
  }
  if (name.includes('united arab emirates') || name.includes('saudi') || name.includes('palestin') || name.includes('w. sahara')) {
    return 'Gulf & MENA';
  }
  if (name.includes('congo') || name.includes('sudan') || name.includes('ivory') || name.includes("côte d'ivoire")) {
    return 'Africa';
  }

  if (lon < -30 && lat >= 14.5) return 'North America';
  if (lon < -30 && lat < 14.5) return 'Latin America';
  if (lon >= -18 && lon <= 60 && lat >= 12 && lat <= 40) return 'Gulf & MENA';
  if (lon >= -25 && lon <= 45 && lat > 36) return 'UK & Europe';
  if (lon >= -20 && lon <= 52 && lat >= -36 && lat < 16) return 'Africa';
  if (lon > 50 && lat >= -50) return 'Asia-Pacific';
  return 'Global';
}

function describeOceanOrArea(lon: number, lat: number): { label: string; region: TargetRegion } {
  if (lon < -30 && lat >= 14) return { label: 'North Atlantic / Americas Basin', region: 'North America' };
  if (lon < -30 && lat < 14) return { label: 'South Atlantic / Pacific Waters', region: 'Latin America' };
  if (lon >= -30 && lon <= 30 && lat > 34) return { label: 'European Coastal Waters', region: 'UK & Europe' };
  if (lon >= 30 && lon <= 65 && lat >= 10 && lat <= 35) return { label: 'Arabian Sea & Gulf Waters', region: 'Gulf & MENA' };
  if (lon >= -20 && lon <= 52 && lat >= -38 && lat < 15) return { label: 'African Coastal Basin', region: 'Africa' };
  if (lon > 65 || lon < -140) return { label: 'Indo-Pacific Waters', region: 'Asia-Pacific' };
  return { label: `International Waters (${lat.toFixed(1)}°, ${lon.toFixed(1)}°)`, region: 'Global' };
}

function getMarkerColors(kind: LiveMarkerKind) {
  if (kind === 'client') {
    return { core: '#10B981', halo: 'rgba(16, 185, 129, 0.28)', label: 'Active Client' };
  }
  if (kind === 'call') {
    return { core: '#F59E0B', halo: 'rgba(245, 158, 11, 0.28)', label: 'Discovery Call' };
  }
  return { core: '#DD5036', halo: 'rgba(221, 80, 54, 0.28)', label: 'Quote Lead' };
}

interface CachedAtlasData {
  countries: FeatureCollection<Geometry, CountryProps>;
  land: ReturnType<typeof feature>;
  graticule: ReturnType<typeof geoGraticule10>;
  dots: LandDot[];
}

let cachedAtlasData: CachedAtlasData | null = null;

function getAtlasData(): CachedAtlasData {
  if (cachedAtlasData) return cachedAtlasData;

  const topology = worldAtlas as unknown as Topology<{
    countries: GeometryCollection<CountryProps>;
    land: GeometryCollection<Record<string, unknown>>;
  }>;
  const countries = feature(topology, topology.objects.countries) as FeatureCollection<
    Geometry,
    CountryProps
  >;
  const land = feature(topology, topology.objects.land);
  const graticule = geoGraticule10();

  const countryBounds = countries.features.map((c) => ({
    feature: c,
    bounds: geoBounds(c),
  }));

  // Generate Fibonacci sphere lattice (~9,500 samples -> ~2,750 land dots)
  const dots: LandDot[] = [];
  const totalSamples = 9500;
  const goldenRatio = (1 + Math.sqrt(5)) / 2;

  for (let i = 0; i < totalSamples; i++) {
    const theta = (2 * Math.PI * i) / goldenRatio;
    const phi = Math.acos(1 - (2 * (i + 0.5)) / totalSamples);
    const lat = 90 - (phi * 180) / Math.PI;
    const lon = (((theta * 180) / Math.PI + 180) % 360) - 180;

    if (geoContains(land, [lon, lat])) {
      const match = countryBounds.find(({ feature: c, bounds: [[minLon, minLat], [maxLon, maxLat]] }) => {
        if (lat < minLat || lat > maxLat) return false;
        const inLon = minLon <= maxLon ? lon >= minLon && lon <= maxLon : lon >= minLon || lon <= maxLon;
        return inLon && geoContains(c, [lon, lat]);
      });
      const countryName = match?.feature.properties?.name || 'Landmass';
      dots.push({
        lon,
        lat,
        countryName,
        region: mapCountryAndCoordsToRegion(countryName, lon, lat),
      });
    }
  }

  cachedAtlasData = { countries, land, graticule, dots };
  return cachedAtlasData;
}

export function RegionalGlobeMap({
  leads,
  campaigns,
  isNight,
  onSelectLead,
  onOpenClientsTab,
  onOpenCreateLead,
}: {
  leads: LeadRecord[];
  campaigns: CampaignRecord[];
  isNight: boolean;
  onSelectLead?: (lead: LeadRecord) => void;
  onOpenClientsTab?: () => void;
  onOpenCreateLead?: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dotRevealStartRef = useRef<number | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<TargetRegion>('North America');
  const [clickedArea, setClickedArea] = useState<{
    name: string;
    region: TargetRegion;
    coordsLabel: string;
  }>({
    name: 'Global Pipeline · Denver HQ',
    region: 'North America',
    coordsLabel: '39.7° N, 105.0° W',
  });
  const [hoveredArea, setHoveredArea] = useState<string | null>(null);
  const [selectedMarkerId, setSelectedMarkerId] = useState<string | null>(null);
  const [autoSpin, setAutoSpin] = useState(true);

  const rotationRef = useRef<[number, number]>([98, -38]);
  const targetRotationRef = useRef<[number, number] | null>(null);
  const draggingRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    moved: false,
  });

  // Precompute real geography & spherical halftone dots once (cached at module level)
  const geoData = useMemo(() => getAtlasData(), []);

  // Build live markers from real Firestore leads & active/onboarding campaigns ONLY
  const liveMarkers = useMemo<LiveGlobeMarker[]>(() => {
    const raw: LiveGlobeMarker[] = [];
    const coordCount = new Map<string, number>();

    const nextJitteredCoords = (lat: number, lng: number): [number, number] => {
      const key = `${lat.toFixed(1)},${lng.toFixed(1)}`;
      const seen = coordCount.get(key) || 0;
      coordCount.set(key, seen + 1);
      if (seen === 0) return [lng, lat];
      const angle = seen * 2.399963; // golden angle
      const radiusDeg = 1.15 + Math.floor(seen / 3) * 0.65;
      return [
        Math.max(-179, Math.min(179, lng + Math.cos(angle) * radiusDeg)),
        Math.max(-85, Math.min(85, lat + Math.sin(angle) * radiusDeg)),
      ];
    };

    for (const lead of leads) {
      if (lead.status === 'archived') continue;
      const geo = resolveGeoForRecord({
        country: lead.country,
        countryCode: lead.countryCode,
        lat: lead.lat,
        lng: lead.lng,
        timezone: lead.timezone,
        region: lead.region,
      });

      const kind: LiveMarkerKind =
        lead.status === 'won'
          ? 'client'
          : lead.type === 'call' || lead.status === 'booked'
            ? 'call'
            : 'lead';

      raw.push({
        id: `lead_${lead.id}`,
        kind,
        title: lead.company || lead.name || lead.email,
        subtitle:
          kind === 'call' && lead.preferredDay
            ? `Call · ${lead.preferredDay} ${lead.preferredSlot || ''}`
            : `${(lead.services && lead.services[0]) || lead.type} · ${lead.status}`,
        country: geo.country,
        region: geo.region,
        coords: nextJitteredCoords(geo.lat, geo.lng),
        valueLabel: `$${(lead.estimatedValue || 0).toLocaleString()}`,
        lead,
      });
    }

    for (const cmp of campaigns) {
      if (cmp.status !== 'active' && cmp.status !== 'onboarding') continue;
      const geo = resolveGeoForRecord({
        country: cmp.country,
        countryCode: cmp.countryCode,
        lat: cmp.lat,
        lng: cmp.lng,
        region: cmp.region,
      });

      raw.push({
        id: `cmp_${cmp.id}`,
        kind: 'client',
        title: cmp.clientName,
        subtitle: `Campaign · ${cmp.channel} (${cmp.status})`,
        country: geo.country,
        region: geo.region,
        coords: nextJitteredCoords(geo.lat, geo.lng),
        valueLabel: `$${cmp.monthlyRetainer.toLocaleString()}/mo`,
        campaign: cmp,
      });
    }

    return raw;
  }, [leads, campaigns]);

  const markerCounts = useMemo(() => {
    let quoteLeads = 0;
    let calls = 0;
    let clients = 0;
    for (const m of liveMarkers) {
      if (m.kind === 'client') clients++;
      else if (m.kind === 'call') calls++;
      else quoteLeads++;
    }
    return { quoteLeads, calls, clients, total: liveMarkers.length };
  }, [liveMarkers]);

  const stats = useMemo(() => {
    return TARGET_REGIONS.map((r) => {
      const regionLeads = leads.filter((l) => {
        if (l.status === 'archived') return false;
        const resolved = resolveGeoForRecord({
          country: l.country,
          countryCode: l.countryCode,
          lat: l.lat,
          lng: l.lng,
          timezone: l.timezone,
          region: l.region,
        });
        return resolved.region === r;
      });
      const regionCampaigns = campaigns.filter((c) => {
        const resolved = resolveGeoForRecord({
          country: c.country,
          countryCode: c.countryCode,
          lat: c.lat,
          lng: c.lng,
          region: c.region,
        });
        return resolved.region === r;
      });
      const value =
        regionLeads.reduce((acc, l) => acc + (l.estimatedValue || 0), 0) +
        regionCampaigns.reduce((acc, c) => acc + (c.monthlyRetainer || 0), 0);
      return {
        region: r,
        leads: regionLeads,
        campaigns: regionCampaigns,
        leadCount: regionLeads.length,
        clientCount: regionCampaigns.length,
        pipelineUsd: value,
      };
    });
  }, [leads, campaigns]);

  const activeStat = stats.find((s) => s.region === selectedRegion) || stats[0];

  const focusRegion = (region: TargetRegion, label?: string) => {
    setSelectedRegion(region);
    const target = REGION_FOCUS_ROTATION[region] || REGION_FOCUS_ROTATION.Global;
    targetRotationRef.current = [target[0], target[1]];
    if (label) {
      setClickedArea({
        name: label,
        region,
        coordsLabel: `${Math.abs(target[1]).toFixed(1)}° ${target[1] <= 0 ? 'N' : 'S'}, ${Math.abs(target[0]).toFixed(1)}° ${target[0] >= 0 ? 'W' : 'E'}`,
      });
    }
  };

  // Smooth interactive Canvas render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frameId = 0;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const size = Math.max(260, Math.min(rect.width || 420, 480));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.round(size * dpr) || canvas.height !== Math.round(size * dpr)) {
        canvas.width = Math.round(size * dpr);
        canvas.height = Math.round(size * dpr);
      }

      if (targetRotationRef.current) {
        const [tx, ty] = targetRotationRef.current;
        const [cx, cy] = rotationRef.current;
        const dx = ((tx - cx + 540) % 360) - 180;
        const dy = ty - cy;
        if (Math.abs(dx) < 0.25 && Math.abs(dy) < 0.25) {
          rotationRef.current = [tx, ty];
          targetRotationRef.current = null;
        } else {
          rotationRef.current = [cx + dx * 0.12, cy + dy * 0.12];
        }
      } else if (autoSpin && !draggingRef.current.active && !prefersReducedMotion) {
        rotationRef.current = [rotationRef.current[0] - 0.12, rotationRef.current[1]];
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, size, size);

      const radius = size * 0.455;
      const center = size / 2;
      const projection = geoOrthographic()
        .scale(radius)
        .translate([center, center])
        .rotate([rotationRef.current[0], rotationRef.current[1], 0])
        .clipAngle(90);

      const pathGen = geoPath(projection, ctx);

      // 1. Sphere Base & Studio Rim Gradient
      const sphereGrad = ctx.createRadialGradient(
        center - radius * 0.28,
        center - radius * 0.28,
        radius * 0.1,
        center,
        center,
        radius
      );
      if (isNight) {
        sphereGrad.addColorStop(0, '#221F1B');
        sphereGrad.addColorStop(0.7, '#151310');
        sphereGrad.addColorStop(1, '#0C0B09');
      } else {
        sphereGrad.addColorStop(0, '#FFFFFF');
        sphereGrad.addColorStop(0.75, '#F4F1EC');
        sphereGrad.addColorStop(1, '#E5DFD6');
      }

      ctx.beginPath();
      ctx.arc(center, center, radius, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();
      ctx.lineWidth = 1.25;
      ctx.strokeStyle = isNight ? 'rgba(255,255,255,0.14)' : 'rgba(20,20,20,0.12)';
      ctx.stroke();

      // 2. Subtle Lat/Lon Graticule Lines
      ctx.beginPath();
      pathGen(geoData.graticule);
      ctx.strokeStyle = isNight ? 'rgba(255,255,255,0.045)' : 'rgba(20,20,20,0.05)';
      ctx.lineWidth = 0.7;
      ctx.stroke();

      // 3. Subtle Selected Country Polygon Fill (if clicked exact country)
      const clickedLower = clickedArea.name.toLowerCase();
      const matchedClickedFeature = geoData.countries.features.find((c: Feature<Geometry, CountryProps>) => {
        const cname = (c.properties?.name || '').toLowerCase();
        return cname && clickedLower.includes(cname);
      });
      if (matchedClickedFeature) {
        ctx.beginPath();
        pathGen(matchedClickedFeature);
        ctx.fillStyle = isNight ? 'rgba(221, 80, 54, 0.2)' : 'rgba(221, 80, 54, 0.14)';
        ctx.fill();
      }

      // 4. Dotted Halftone Continents (progressive radar-wave reveal on mount)
      if (dotRevealStartRef.current === null) {
        dotRevealStartRef.current = performance.now();
      }
      const revealElapsed = performance.now() - dotRevealStartRef.current;
      const revealRatio = Math.min(1, revealElapsed / 750);
      const visibleDotCount = Math.floor(revealRatio * geoData.dots.length);

      const centerGeo: [number, number] = [-rotationRef.current[0], -rotationRef.current[1]];
      const dotBaseColor = isNight ? 'rgba(234, 227, 219, 0.28)' : 'rgba(30, 30, 30, 0.24)';

      for (let i = 0; i < visibleDotCount; i++) {
        const dot = geoData.dots[i];
        const dLon = ((dot.lon - centerGeo[0]) * Math.PI) / 180;
        const lat1 = (centerGeo[1] * Math.PI) / 180;
        const lat2 = (dot.lat * Math.PI) / 180;
        const cosAngle =
          Math.sin(lat1) * Math.sin(lat2) + Math.cos(lat1) * Math.cos(lat2) * Math.cos(dLon);
        if (cosAngle <= 0.04) continue;

        const projected = projection([dot.lon, dot.lat]);
        if (!projected) continue;

        const isActiveRegion = selectedRegion !== 'Global' && dot.region === selectedRegion;
        const isExactCountry =
          matchedClickedFeature &&
          dot.countryName.toLowerCase() === (matchedClickedFeature.properties?.name || '').toLowerCase();

        ctx.beginPath();
        const r = isExactCountry ? 2.15 : isActiveRegion ? 1.7 : 1.32;
        ctx.arc(projected[0], projected[1], r, 0, Math.PI * 2);
        if (isExactCountry) {
          ctx.fillStyle = '#DD5036';
        } else if (isActiveRegion) {
          ctx.fillStyle = isNight ? 'rgba(221, 80, 54, 0.65)' : 'rgba(221, 80, 54, 0.56)';
        } else {
          ctx.fillStyle = dotBaseColor;
        }
        ctx.fill();
      }

      // 5. Live Lead & Active Client Markers ONLY (no static decorative hubs)
      for (const marker of liveMarkers) {
        const dLon = ((marker.coords[0] - centerGeo[0]) * Math.PI) / 180;
        const lat1 = (centerGeo[1] * Math.PI) / 180;
        const lat2 = (marker.coords[1] * Math.PI) / 180;
        const cosAngle =
          Math.sin(lat1) * Math.sin(lat2) + Math.cos(lat1) * Math.cos(lat2) * Math.cos(dLon);
        if (cosAngle <= 0.06) continue;

        const pt = projection(marker.coords);
        if (!pt) continue;

        const colors = getMarkerColors(marker.kind);
        const isSelected = selectedMarkerId === marker.id;

        // Soft halo
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], isSelected ? 11.5 : 8, 0, Math.PI * 2);
        ctx.fillStyle = colors.halo;
        ctx.fill();

        if (isSelected) {
          ctx.beginPath();
          ctx.arc(pt[0], pt[1], 8.2, 0, Math.PI * 2);
          ctx.strokeStyle = colors.core;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }

        // Crisp core pin
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], isSelected ? 5 : 4.1, 0, Math.PI * 2);
        ctx.fillStyle = colors.core;
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = isNight ? '#151310' : '#FFFFFF';
        ctx.stroke();
      }

      ctx.restore();
      frameId = window.requestAnimationFrame(draw);
    };

    frameId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(frameId);
  }, [geoData, liveMarkers, selectedRegion, clickedArea, selectedMarkerId, isNight, autoSpin]);

  const inspectCanvasPoint = (clientX: number, clientY: number, isClick: boolean) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const size = Math.max(260, Math.min(rect.width || 420, 480));
    const x = ((clientX - rect.left) / rect.width) * size;
    const y = ((clientY - rect.top) / rect.height) * size;
    const radius = size * 0.455;
    const center = size / 2;

    const dist = Math.hypot(x - center, y - center);
    if (dist > radius) {
      if (!isClick) setHoveredArea(null);
      return;
    }

    const projection = geoOrthographic()
      .scale(radius)
      .translate([center, center])
      .rotate([rotationRef.current[0], rotationRef.current[1], 0])
      .clipAngle(90);

    // Check live lead/client markers on visible hemisphere first (within 14px click radius)
    const centerGeo: [number, number] = [-rotationRef.current[0], -rotationRef.current[1]];
    let closestMarker: { marker: LiveGlobeMarker; dist: number } | null = null;
    for (const marker of liveMarkers) {
      const dLon = ((marker.coords[0] - centerGeo[0]) * Math.PI) / 180;
      const lat1 = (centerGeo[1] * Math.PI) / 180;
      const lat2 = (marker.coords[1] * Math.PI) / 180;
      const cosAngle =
        Math.sin(lat1) * Math.sin(lat2) + Math.cos(lat1) * Math.cos(lat2) * Math.cos(dLon);
      if (cosAngle <= 0.06) continue;

      const pt = projection(marker.coords);
      if (!pt) continue;
      const d = Math.hypot(pt[0] - x, pt[1] - y);
      if (d <= 14 && (!closestMarker || d < closestMarker.dist)) {
        closestMarker = { marker, dist: d };
      }
    }

    if (closestMarker) {
      const m = closestMarker.marker;
      if (!isClick) {
        setHoveredArea(`${m.title} · ${m.country} · ${m.valueLabel}`);
        return;
      }
      setAutoSpin(false);
      setSelectedMarkerId(m.id);
      setSelectedRegion(m.region);
      setClickedArea({
        name: `${m.title} (${m.country})`,
        region: m.region,
        coordsLabel: `${Math.abs(m.coords[1]).toFixed(1)}° ${m.coords[1] >= 0 ? 'N' : 'S'}, ${Math.abs(m.coords[0]).toFixed(1)}° ${m.coords[0] >= 0 ? 'E' : 'W'}`,
      });
      if (m.lead && onSelectLead) {
        onSelectLead(m.lead);
      } else if (m.campaign && onOpenClientsTab) {
        onOpenClientsTab();
      }
      return;
    }

    const coords = projection.invert?.([x, y]);
    if (!coords) return;

    const [lon, lat] = coords;

    const hitCountry = geoData.countries.features.find((c) => geoContains(c, [lon, lat]));
    if (hitCountry?.properties?.name) {
      const cName = hitCountry.properties.name;
      const mappedRegion = mapCountryAndCoordsToRegion(cName, lon, lat);
      if (!isClick) {
        setHoveredArea(`${cName} · ${mappedRegion}`);
        return;
      }
      setAutoSpin(false);
      setSelectedMarkerId(null);
      setSelectedRegion(mappedRegion);
      setClickedArea({
        name: cName,
        region: mappedRegion,
        coordsLabel: `${Math.abs(lat).toFixed(1)}° ${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lon).toFixed(1)}° ${lon >= 0 ? 'E' : 'W'}`,
      });
      return;
    }

    const water = describeOceanOrArea(lon, lat);
    if (!isClick) {
      setHoveredArea(water.label);
      return;
    }
    setAutoSpin(false);
    setSelectedMarkerId(null);
    setSelectedRegion(water.region);
    setClickedArea({
      name: water.label,
      region: water.region,
      coordsLabel: `${Math.abs(lat).toFixed(1)}° ${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lon).toFixed(1)}° ${lon >= 0 ? 'E' : 'W'}`,
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
      {/* Left Interactive Dotted 3D Globe */}
      <div className="lg:col-span-6 flex flex-col items-center">
        <div className="relative w-full max-w-[440px] aspect-square flex items-center justify-center">
          <canvas
            ref={canvasRef}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              targetRotationRef.current = null;
              draggingRef.current = {
                active: true,
                startX: e.clientX,
                startY: e.clientY,
                lastX: e.clientX,
                lastY: e.clientY,
                moved: false,
              };
            }}
            onPointerMove={(e) => {
              if (draggingRef.current.active) {
                const dx = e.clientX - draggingRef.current.lastX;
                const dy = e.clientY - draggingRef.current.lastY;
                if (
                  Math.hypot(
                    e.clientX - draggingRef.current.startX,
                    e.clientY - draggingRef.current.startY
                  ) > 5
                ) {
                  draggingRef.current.moved = true;
                  setAutoSpin(false);
                }
                rotationRef.current = [
                  rotationRef.current[0] + dx * 0.42,
                  Math.max(-75, Math.min(75, rotationRef.current[1] - dy * 0.42)),
                ];
                draggingRef.current.lastX = e.clientX;
                draggingRef.current.lastY = e.clientY;
              } else {
                inspectCanvasPoint(e.clientX, e.clientY, false);
              }
            }}
            onPointerUp={(e) => {
              const wasClick = draggingRef.current.active && !draggingRef.current.moved;
              draggingRef.current.active = false;
              if (wasClick) {
                inspectCanvasPoint(e.clientX, e.clientY, true);
              }
            }}
            onPointerLeave={() => {
              draggingRef.current.active = false;
              setHoveredArea(null);
            }}
            aria-label="Interactive Global Live Lead & Client Globe — Drag to rotate, click any pin or country to inspect"
            className="w-full h-full cursor-grab active:cursor-grabbing touch-none select-none"
          />

          {/* Top-left Hover Readout Pill */}
          {hoveredArea && (
            <div
              className={`pointer-events-none absolute top-2 left-2 rounded-full px-3 py-1 text-[11px] font-medium border shadow-sm max-w-[260px] truncate ${
                isNight
                  ? 'bg-[#11100E]/92 border-white/15 text-[#F3EDE6]'
                  : 'bg-white/95 border-[#141414]/15 text-[#141414]'
              }`}
            >
              {hoveredArea}
            </div>
          )}

          {/* Top-right Auto-Rotate Toggle */}
          <button
            type="button"
            onClick={() => setAutoSpin((s) => !s)}
            className={`absolute top-2 right-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold border cursor-pointer transition-colors ${
              isNight
                ? 'bg-[#1A1815] border-white/15 text-[#EAE3DB]/80 hover:border-[#DD5036]'
                : 'bg-white border-[#141414]/12 text-[#141414]/80 hover:border-[#141414]'
            }`}
          >
            <RotateCcw className="w-3 h-3 text-[#DD5036]" />
            <span>{autoSpin ? 'Pause Spin' : 'Auto Spin'}</span>
          </button>
        </div>

        {/* Live Marker Legend */}
        <div
          className={`mt-2 flex flex-wrap items-center justify-center gap-4 text-[11.5px] px-4 py-2 rounded-xl border ${
            isNight ? 'bg-[#11100E] border-white/10 text-[#EAE3DB]/80' : 'bg-[#FAF8F5] border-[#141414]/10 text-[#171717]/80'
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#DD5036]" />
            <span>Quote Leads ({markerCounts.quoteLeads})</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
            <span>Discovery Calls ({markerCounts.calls})</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
            <span>Active Clients ({markerCounts.clients})</span>
          </span>
        </div>

        {/* Interactive Global Region Quick-Jump Bar */}
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5">
          {(
            [
              { label: 'North America', region: 'North America' as TargetRegion, area: 'North America · Denver HQ' },
              { label: 'Latin America', region: 'Latin America' as TargetRegion, area: 'Latin America' },
              { label: 'UK & Europe', region: 'UK & Europe' as TargetRegion, area: 'UK & Europe' },
              { label: 'Gulf & MENA', region: 'Gulf & MENA' as TargetRegion, area: 'Gulf & MENA' },
              { label: 'Asia-Pacific', region: 'Asia-Pacific' as TargetRegion, area: 'Asia-Pacific' },
              { label: 'Africa', region: 'Africa' as TargetRegion, area: 'Africa' },
            ]
          ).map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setAutoSpin(false);
                setSelectedMarkerId(null);
                focusRegion(preset.region, preset.area);
              }}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                selectedRegion === preset.region
                  ? 'bg-[#DD5036] border-[#DD5036] text-[#141414] font-semibold'
                  : isNight
                    ? 'border-white/15 text-[#EAE3DB]/75 hover:border-[#DD5036]'
                    : 'border-[#141414]/15 text-[#171717]/75 hover:border-[#141414]'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <p className={`mt-2 text-[11.5px] text-center ${isNight ? 'text-[#EAE3DB]/55' : 'text-[#171717]/55'}`}>
          {markerCounts.total === 0
            ? 'Globe plots real leads & active client campaigns as they arrive · Drag or click any country'
            : 'Drag to rotate · Click any glowing marker dot to open lead or campaign details'}
        </p>
      </div>

      {/* Right Functional Territory Inspector & Live Leads */}
      <div className="lg:col-span-6 space-y-4">
        {/* Selected Area Banner */}
        <div
          className={`rounded-2xl border p-5 ${
            isNight
              ? 'bg-[#11100E] border-white/12 text-[#F3EDE6]'
              : 'bg-[#FAF8F5] border-[#141414]/12 text-[#141414]'
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#DD5036]">
                <MapPin className="w-3.5 h-3.5" />
                <span>Selected Territory · {clickedArea.region}</span>
              </div>
              <h3 className="mt-1 text-[20px] font-extrabold leading-snug">
                {clickedArea.name}
              </h3>
              <div className="mt-0.5 text-[11.5px] opacity-60 tabular-nums flex items-center gap-1.5">
                <Compass className="w-3 h-3" />
                <span>{clickedArea.coordsLabel}</span>
              </div>
            </div>

            <div className="text-right">
              <div className="text-[24px] font-extrabold text-[#DD5036] tabular-nums leading-none">
                ${activeStat.pipelineUsd.toLocaleString()}
              </div>
              <div className="mt-1 text-[11.5px] opacity-65 tabular-nums">
                {activeStat.leadCount} {activeStat.leadCount === 1 ? 'lead' : 'leads'} ·{' '}
                {activeStat.clientCount} {activeStat.clientCount === 1 ? 'campaign' : 'campaigns'}
              </div>
            </div>
          </div>
        </div>

        {/* Clickable Global Region Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {stats.map((row) => {
            const isSelected = row.region === selectedRegion;
            return (
              <button
                key={row.region}
                type="button"
                onClick={() => {
                  setAutoSpin(false);
                  setSelectedMarkerId(null);
                  focusRegion(row.region, row.region);
                }}
                className={`text-left px-3.5 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                  isSelected
                    ? isNight
                      ? 'bg-[#26221E] border-[#DD5036] text-[#F3EDE6]'
                      : 'bg-white border-[#DD5036] text-[#141414] shadow-xs'
                    : isNight
                      ? 'bg-[#161411] border-white/10 text-[#EAE3DB]/80 hover:border-white/25'
                      : 'bg-white border-[#141414]/10 text-[#171717]/80 hover:border-[#141414]/30'
                }`}
              >
                <div className="text-[12px] font-bold truncate">{row.region}</div>
                <div className="mt-1 flex items-center justify-between gap-2 text-[11px] tabular-nums">
                  <span className="opacity-65">
                    {row.leadCount}L · {row.clientCount}C
                  </span>
                  <span className="font-bold text-[#DD5036]">
                    ${row.pipelineUsd.toLocaleString()}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Functional Drilldown List for Selected Region */}
        <div
          className={`rounded-2xl border p-5 space-y-3 ${
            isNight ? 'bg-[#11100E] border-white/12' : 'bg-[#FAF8F5] border-[#141414]/12'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-[13px] font-bold uppercase tracking-[0.1em] opacity-75">
              Live Records in {selectedRegion}
            </h4>
            {onOpenCreateLead && (
              <button
                type="button"
                onClick={onOpenCreateLead}
                className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#DD5036] hover:underline cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Lead</span>
              </button>
            )}
          </div>

          {activeStat.leads.length === 0 && activeStat.campaigns.length === 0 ? (
            <p className="text-[13px] opacity-65 py-3">
              No active leads or campaigns recorded in {selectedRegion} yet. Click another country on the globe or add a lead.
            </p>
          ) : (
            <div className="divide-y divide-current/10 max-h-[220px] overflow-y-auto pr-1">
              {activeStat.leads.map((lead) => {
                const isCall = lead.type === 'call' || lead.status === 'booked';
                const isWon = lead.status === 'won';
                const dotColor = isWon
                  ? 'bg-[#10B981]'
                  : isCall
                    ? 'bg-[#F59E0B]'
                    : 'bg-[#DD5036]';
                return (
                  <button
                    key={lead.id}
                    type="button"
                    onClick={() => onSelectLead && onSelectLead(lead)}
                    className="w-full py-2.5 flex items-center justify-between gap-3 text-left hover:opacity-80 cursor-pointer"
                  >
                    <div className="min-w-0 flex items-center gap-2.5">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${dotColor}`} />
                      <div className="min-w-0">
                        <div className="text-[13px] font-semibold truncate">
                          {lead.company || lead.name || lead.email}
                        </div>
                        <div className="text-[11px] opacity-60 truncate">
                          {lead.country || lead.region || 'Global'} ·{' '}
                          {(lead.services && lead.services[0]) || lead.type} · {lead.status}
                        </div>
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-1 text-[12px] font-bold text-[#DD5036] tabular-nums shrink-0">
                      <span>${(lead.estimatedValue || 0).toLocaleString()}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </button>
                );
              })}
              {activeStat.campaigns.map((cmp) => (
                <button
                  key={cmp.id}
                  type="button"
                  onClick={() => onOpenClientsTab && onOpenClientsTab()}
                  className="w-full py-2.5 flex items-center justify-between gap-3 text-left hover:opacity-80 cursor-pointer"
                >
                  <div className="min-w-0 flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold truncate">{cmp.clientName}</div>
                      <div className="text-[11px] opacity-60 truncate">
                        {cmp.country || cmp.region} · {cmp.channel} · {cmp.status}
                      </div>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1 text-[12px] font-bold text-[#10B981] tabular-nums shrink-0">
                    <span>${cmp.monthlyRetainer.toLocaleString()}/mo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
