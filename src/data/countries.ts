export type TargetRegion =
  | 'North America'
  | 'Latin America'
  | 'UK & Europe'
  | 'Gulf & MENA'
  | 'Asia-Pacific'
  | 'Africa'
  | 'Global';

export const TARGET_REGIONS: TargetRegion[] = [
  'North America',
  'Latin America',
  'UK & Europe',
  'Gulf & MENA',
  'Asia-Pacific',
  'Africa',
  'Global',
];

export interface CountryOption {
  code: string;
  name: string;
  region: TargetRegion;
  lat: number;
  lng: number;
  aliases?: string[];
}

export const GLOBAL_COUNTRIES: CountryOption[] = [
  { code: 'US', name: 'United States', region: 'North America', lat: 39.7392, lng: -104.9903, aliases: ['USA', 'America', 'United States of America', 'Denver'] },
  { code: 'CA', name: 'Canada', region: 'North America', lat: 56.1304, lng: -106.3468, aliases: ['Toronto', 'Vancouver'] },
  { code: 'MX', name: 'Mexico', region: 'North America', lat: 23.6345, lng: -102.5528, aliases: ['CDMX'] },
  { code: 'AE', name: 'United Arab Emirates', region: 'Gulf & MENA', lat: 24.4539, lng: 54.3773, aliases: ['UAE', 'Dubai', 'Abu Dhabi', 'Sharjah'] },
  { code: 'SA', name: 'Saudi Arabia', region: 'Gulf & MENA', lat: 23.8859, lng: 45.0792, aliases: ['KSA', 'Riyadh', 'Jeddah'] },
  { code: 'QA', name: 'Qatar', region: 'Gulf & MENA', lat: 25.3548, lng: 51.1839, aliases: ['Doha'] },
  { code: 'KW', name: 'Kuwait', region: 'Gulf & MENA', lat: 29.3117, lng: 47.4818 },
  { code: 'BH', name: 'Bahrain', region: 'Gulf & MENA', lat: 26.0667, lng: 50.5577, aliases: ['Manama'] },
  { code: 'OM', name: 'Oman', region: 'Gulf & MENA', lat: 21.4735, lng: 55.9754, aliases: ['Muscat'] },
  { code: 'GB', name: 'United Kingdom', region: 'UK & Europe', lat: 54.5, lng: -2.5, aliases: ['UK', 'Britain', 'England', 'Scotland', 'London'] },
  { code: 'AU', name: 'Australia', region: 'Asia-Pacific', lat: -25.2744, lng: 133.7751, aliases: ['Sydney', 'Melbourne'] },
  { code: 'PK', name: 'Pakistan', region: 'Asia-Pacific', lat: 30.3753, lng: 69.3451, aliases: ['Lahore', 'Karachi', 'Islamabad'] },
  { code: 'AF', name: 'Afghanistan', region: 'Asia-Pacific', lat: 33.9391, lng: 67.71 },
  { code: 'AL', name: 'Albania', region: 'UK & Europe', lat: 41.1533, lng: 20.1683 },
  { code: 'DZ', name: 'Algeria', region: 'Gulf & MENA', lat: 28.0339, lng: 1.6596 },
  { code: 'AD', name: 'Andorra', region: 'UK & Europe', lat: 42.5063, lng: 1.5218 },
  { code: 'AO', name: 'Angola', region: 'Africa', lat: -11.2027, lng: 17.8739 },
  { code: 'AG', name: 'Antigua and Barbuda', region: 'Latin America', lat: 17.0608, lng: -61.7964 },
  { code: 'AR', name: 'Argentina', region: 'Latin America', lat: -38.4161, lng: -63.6167, aliases: ['Buenos Aires'] },
  { code: 'AM', name: 'Armenia', region: 'UK & Europe', lat: 40.0691, lng: 45.0382 },
  { code: 'AT', name: 'Austria', region: 'UK & Europe', lat: 47.5162, lng: 14.5501, aliases: ['Vienna'] },
  { code: 'AZ', name: 'Azerbaijan', region: 'Asia-Pacific', lat: 40.1431, lng: 47.5769, aliases: ['Baku'] },
  { code: 'BS', name: 'Bahamas', region: 'Latin America', lat: 25.0343, lng: -77.3963 },
  { code: 'BD', name: 'Bangladesh', region: 'Asia-Pacific', lat: 23.685, lng: 90.3563, aliases: ['Dhaka'] },
  { code: 'BB', name: 'Barbados', region: 'Latin America', lat: 13.1939, lng: -59.5432 },
  { code: 'BY', name: 'Belarus', region: 'UK & Europe', lat: 53.7098, lng: 27.9534 },
  { code: 'BE', name: 'Belgium', region: 'UK & Europe', lat: 50.5039, lng: 4.4699, aliases: ['Brussels'] },
  { code: 'BZ', name: 'Belize', region: 'Latin America', lat: 17.1899, lng: -88.4976 },
  { code: 'BJ', name: 'Benin', region: 'Africa', lat: 9.3077, lng: 2.3158 },
  { code: 'BT', name: 'Bhutan', region: 'Asia-Pacific', lat: 27.5142, lng: 90.4336 },
  { code: 'BO', name: 'Bolivia', region: 'Latin America', lat: -16.2902, lng: -63.5887 },
  { code: 'BA', name: 'Bosnia and Herzegovina', region: 'UK & Europe', lat: 43.9159, lng: 17.6791 },
  { code: 'BW', name: 'Botswana', region: 'Africa', lat: -22.3285, lng: 24.6849 },
  { code: 'BR', name: 'Brazil', region: 'Latin America', lat: -14.235, lng: -51.9253, aliases: ['Brasil', 'Sao Paulo', 'Rio'] },
  { code: 'BN', name: 'Brunei', region: 'Asia-Pacific', lat: 4.5353, lng: 114.7277 },
  { code: 'BG', name: 'Bulgaria', region: 'UK & Europe', lat: 42.7339, lng: 25.4858 },
  { code: 'BF', name: 'Burkina Faso', region: 'Africa', lat: 12.2383, lng: -1.5616 },
  { code: 'BI', name: 'Burundi', region: 'Africa', lat: -3.3731, lng: 29.9189 },
  { code: 'KH', name: 'Cambodia', region: 'Asia-Pacific', lat: 12.5657, lng: 104.991 },
  { code: 'CM', name: 'Cameroon', region: 'Africa', lat: 7.3697, lng: 12.3547 },
  { code: 'CV', name: 'Cape Verde', region: 'Africa', lat: 16.5388, lng: -23.0418 },
  { code: 'CF', name: 'Central African Republic', region: 'Africa', lat: 6.6111, lng: 20.9394 },
  { code: 'TD', name: 'Chad', region: 'Africa', lat: 15.4542, lng: 18.7322 },
  { code: 'CL', name: 'Chile', region: 'Latin America', lat: -35.6751, lng: -71.543, aliases: ['Santiago'] },
  { code: 'CN', name: 'China', region: 'Asia-Pacific', lat: 35.8617, lng: 104.1954, aliases: ['Beijing', 'Shanghai', 'Shenzhen'] },
  { code: 'CO', name: 'Colombia', region: 'Latin America', lat: 4.5709, lng: -74.2973, aliases: ['Bogota', 'Medellin'] },
  { code: 'KM', name: 'Comoros', region: 'Africa', lat: -11.6455, lng: 43.3333 },
  { code: 'CG', name: 'Congo', region: 'Africa', lat: -0.228, lng: 15.8277 },
  { code: 'CD', name: 'Congo (DRC)', region: 'Africa', lat: -4.0383, lng: 21.7587 },
  { code: 'CR', name: 'Costa Rica', region: 'Latin America', lat: 9.7489, lng: -83.7534 },
  { code: 'HR', name: 'Croatia', region: 'UK & Europe', lat: 45.1, lng: 15.2 },
  { code: 'CU', name: 'Cuba', region: 'Latin America', lat: 21.5218, lng: -77.7812 },
  { code: 'CY', name: 'Cyprus', region: 'UK & Europe', lat: 35.1264, lng: 33.4299 },
  { code: 'CZ', name: 'Czech Republic', region: 'UK & Europe', lat: 49.8175, lng: 15.473, aliases: ['Czechia', 'Prague'] },
  { code: 'DK', name: 'Denmark', region: 'UK & Europe', lat: 56.2639, lng: 9.5018, aliases: ['Copenhagen'] },
  { code: 'DJ', name: 'Djibouti', region: 'Africa', lat: 11.8251, lng: 42.5903 },
  { code: 'DM', name: 'Dominica', region: 'Latin America', lat: 15.415, lng: -61.371 },
  { code: 'DO', name: 'Dominican Republic', region: 'Latin America', lat: 18.7357, lng: -70.1627 },
  { code: 'EC', name: 'Ecuador', region: 'Latin America', lat: -1.8312, lng: -78.1834 },
  { code: 'EG', name: 'Egypt', region: 'Gulf & MENA', lat: 26.8206, lng: 30.8025, aliases: ['Cairo'] },
  { code: 'SV', name: 'El Salvador', region: 'Latin America', lat: 13.7942, lng: -88.8965 },
  { code: 'GQ', name: 'Equatorial Guinea', region: 'Africa', lat: 1.6508, lng: 10.2679 },
  { code: 'ER', name: 'Eritrea', region: 'Africa', lat: 15.1794, lng: 39.7823 },
  { code: 'EE', name: 'Estonia', region: 'UK & Europe', lat: 58.5953, lng: 25.0136, aliases: ['Tallinn'] },
  { code: 'SZ', name: 'Eswatini', region: 'Africa', lat: -26.5225, lng: 31.4659 },
  { code: 'ET', name: 'Ethiopia', region: 'Africa', lat: 9.145, lng: 40.4897 },
  { code: 'FJ', name: 'Fiji', region: 'Asia-Pacific', lat: -17.7134, lng: 178.065 },
  { code: 'FI', name: 'Finland', region: 'UK & Europe', lat: 61.9241, lng: 25.7482, aliases: ['Helsinki'] },
  { code: 'FR', name: 'France', region: 'UK & Europe', lat: 46.2276, lng: 2.2137, aliases: ['Paris'] },
  { code: 'GA', name: 'Gabon', region: 'Africa', lat: -0.8037, lng: 11.6094 },
  { code: 'GM', name: 'Gambia', region: 'Africa', lat: 13.4432, lng: -15.3101 },
  { code: 'GE', name: 'Georgia', region: 'UK & Europe', lat: 42.3154, lng: 43.3569, aliases: ['Tbilisi'] },
  { code: 'DE', name: 'Germany', region: 'UK & Europe', lat: 51.1657, lng: 10.4515, aliases: ['Deutschland', 'Berlin', 'Munich'] },
  { code: 'GH', name: 'Ghana', region: 'Africa', lat: 7.9465, lng: -1.0232, aliases: ['Accra'] },
  { code: 'GR', name: 'Greece', region: 'UK & Europe', lat: 39.0742, lng: 21.8243, aliases: ['Athens'] },
  { code: 'GD', name: 'Grenada', region: 'Latin America', lat: 12.1165, lng: -61.679 },
  { code: 'GT', name: 'Guatemala', region: 'Latin America', lat: 15.7835, lng: -90.2308 },
  { code: 'GN', name: 'Guinea', region: 'Africa', lat: 9.9456, lng: -9.6966 },
  { code: 'GY', name: 'Guyana', region: 'Latin America', lat: 4.8604, lng: -58.9302 },
  { code: 'HT', name: 'Haiti', region: 'Latin America', lat: 18.9712, lng: -72.2852 },
  { code: 'HN', name: 'Honduras', region: 'Latin America', lat: 15.2, lng: -86.2419 },
  { code: 'HK', name: 'Hong Kong', region: 'Asia-Pacific', lat: 22.3193, lng: 114.1694 },
  { code: 'HU', name: 'Hungary', region: 'UK & Europe', lat: 47.1625, lng: 19.5033, aliases: ['Budapest'] },
  { code: 'IS', name: 'Iceland', region: 'UK & Europe', lat: 64.9631, lng: -19.0208 },
  { code: 'IN', name: 'India', region: 'Asia-Pacific', lat: 20.5937, lng: 78.9629, aliases: ['Mumbai', 'Delhi', 'Bangalore'] },
  { code: 'ID', name: 'Indonesia', region: 'Asia-Pacific', lat: -0.7893, lng: 113.9213, aliases: ['Jakarta', 'Bali'] },
  { code: 'IR', name: 'Iran', region: 'Gulf & MENA', lat: 32.4279, lng: 53.688 },
  { code: 'IQ', name: 'Iraq', region: 'Gulf & MENA', lat: 33.2232, lng: 43.6793 },
  { code: 'IE', name: 'Ireland', region: 'UK & Europe', lat: 53.1424, lng: -7.6921, aliases: ['Dublin'] },
  { code: 'IL', name: 'Israel', region: 'Gulf & MENA', lat: 31.0461, lng: 34.8516, aliases: ['Tel Aviv'] },
  { code: 'IT', name: 'Italy', region: 'UK & Europe', lat: 41.8719, lng: 12.5674, aliases: ['Rome', 'Milan'] },
  { code: 'CI', name: 'Ivory Coast', region: 'Africa', lat: 7.54, lng: -5.5471 },
  { code: 'JM', name: 'Jamaica', region: 'Latin America', lat: 18.1096, lng: -77.2975 },
  { code: 'JP', name: 'Japan', region: 'Asia-Pacific', lat: 36.2048, lng: 138.2529, aliases: ['Tokyo', 'Osaka'] },
  { code: 'JO', name: 'Jordan', region: 'Gulf & MENA', lat: 30.5852, lng: 36.2384, aliases: ['Amman'] },
  { code: 'KZ', name: 'Kazakhstan', region: 'Asia-Pacific', lat: 48.0196, lng: 66.9237 },
  { code: 'KE', name: 'Kenya', region: 'Africa', lat: -0.0236, lng: 37.9062, aliases: ['Nairobi'] },
  { code: 'KG', name: 'Kyrgyzstan', region: 'Asia-Pacific', lat: 41.2044, lng: 74.7661 },
  { code: 'LA', name: 'Laos', region: 'Asia-Pacific', lat: 19.8563, lng: 102.4955 },
  { code: 'LV', name: 'Latvia', region: 'UK & Europe', lat: 56.8796, lng: 24.6032 },
  { code: 'LB', name: 'Lebanon', region: 'Gulf & MENA', lat: 33.8547, lng: 35.8623, aliases: ['Beirut'] },
  { code: 'LS', name: 'Lesotho', region: 'Africa', lat: -29.61, lng: 28.2336 },
  { code: 'LR', name: 'Liberia', region: 'Africa', lat: 6.4281, lng: -9.4295 },
  { code: 'LY', name: 'Libya', region: 'Gulf & MENA', lat: 26.3351, lng: 17.2283 },
  { code: 'LI', name: 'Liechtenstein', region: 'UK & Europe', lat: 47.166, lng: 9.5554 },
  { code: 'LT', name: 'Lithuania', region: 'UK & Europe', lat: 55.1694, lng: 23.8813 },
  { code: 'LU', name: 'Luxembourg', region: 'UK & Europe', lat: 49.8153, lng: 6.1296 },
  { code: 'MG', name: 'Madagascar', region: 'Africa', lat: -18.7669, lng: 46.8691 },
  { code: 'MW', name: 'Malawi', region: 'Africa', lat: -13.2543, lng: 34.3015 },
  { code: 'MY', name: 'Malaysia', region: 'Asia-Pacific', lat: 4.2105, lng: 101.9758, aliases: ['Kuala Lumpur'] },
  { code: 'MV', name: 'Maldives', region: 'Asia-Pacific', lat: 3.2028, lng: 73.2207 },
  { code: 'ML', name: 'Mali', region: 'Africa', lat: 17.5707, lng: -3.9962 },
  { code: 'MT', name: 'Malta', region: 'UK & Europe', lat: 35.9375, lng: 14.3754 },
  { code: 'MR', name: 'Mauritania', region: 'Africa', lat: 21.0079, lng: -10.9408 },
  { code: 'MU', name: 'Mauritius', region: 'Africa', lat: -20.3484, lng: 57.5522 },
  { code: 'MD', name: 'Moldova', region: 'UK & Europe', lat: 47.4116, lng: 28.3699 },
  { code: 'MC', name: 'Monaco', region: 'UK & Europe', lat: 43.7384, lng: 7.4246 },
  { code: 'MN', name: 'Mongolia', region: 'Asia-Pacific', lat: 46.8625, lng: 103.8467 },
  { code: 'ME', name: 'Montenegro', region: 'UK & Europe', lat: 42.7087, lng: 19.3744 },
  { code: 'MA', name: 'Morocco', region: 'Gulf & MENA', lat: 31.7917, lng: -7.0926, aliases: ['Casablanca'] },
  { code: 'MZ', name: 'Mozambique', region: 'Africa', lat: -18.6657, lng: 35.5296 },
  { code: 'MM', name: 'Myanmar', region: 'Asia-Pacific', lat: 21.9162, lng: 95.956 },
  { code: 'NA', name: 'Namibia', region: 'Africa', lat: -22.9576, lng: 18.4904 },
  { code: 'NP', name: 'Nepal', region: 'Asia-Pacific', lat: 28.3949, lng: 84.124 },
  { code: 'NL', name: 'Netherlands', region: 'UK & Europe', lat: 52.1326, lng: 5.2913, aliases: ['Holland', 'Amsterdam'] },
  { code: 'NZ', name: 'New Zealand', region: 'Asia-Pacific', lat: -40.9006, lng: 174.886, aliases: ['Auckland'] },
  { code: 'NI', name: 'Nicaragua', region: 'Latin America', lat: 12.8654, lng: -85.2072 },
  { code: 'NE', name: 'Niger', region: 'Africa', lat: 17.6078, lng: 8.0817 },
  { code: 'NG', name: 'Nigeria', region: 'Africa', lat: 9.082, lng: 8.6753, aliases: ['Lagos', 'Abuja'] },
  { code: 'MK', name: 'North Macedonia', region: 'UK & Europe', lat: 41.6086, lng: 21.7453 },
  { code: 'NO', name: 'Norway', region: 'UK & Europe', lat: 60.472, lng: 8.4689, aliases: ['Oslo'] },
  { code: 'PS', name: 'Palestine', region: 'Gulf & MENA', lat: 31.9522, lng: 35.2332 },
  { code: 'PA', name: 'Panama', region: 'Latin America', lat: 8.538, lng: -80.7821 },
  { code: 'PG', name: 'Papua New Guinea', region: 'Asia-Pacific', lat: -6.315, lng: 143.9555 },
  { code: 'PY', name: 'Paraguay', region: 'Latin America', lat: -23.4425, lng: -58.4438 },
  { code: 'PE', name: 'Peru', region: 'Latin America', lat: -9.19, lng: -75.0152, aliases: ['Lima'] },
  { code: 'PH', name: 'Philippines', region: 'Asia-Pacific', lat: 12.8797, lng: 121.774, aliases: ['Manila'] },
  { code: 'PL', name: 'Poland', region: 'UK & Europe', lat: 51.9194, lng: 19.1451, aliases: ['Warsaw'] },
  { code: 'PT', name: 'Portugal', region: 'UK & Europe', lat: 39.3999, lng: -8.2245, aliases: ['Lisbon'] },
  { code: 'PR', name: 'Puerto Rico', region: 'Latin America', lat: 18.2208, lng: -66.5901 },
  { code: 'RO', name: 'Romania', region: 'UK & Europe', lat: 45.9432, lng: 24.9668, aliases: ['Bucharest'] },
  { code: 'RU', name: 'Russia', region: 'UK & Europe', lat: 61.524, lng: 105.3188 },
  { code: 'RW', name: 'Rwanda', region: 'Africa', lat: -1.9403, lng: 29.8739 },
  { code: 'SN', name: 'Senegal', region: 'Africa', lat: 14.4974, lng: -14.4524 },
  { code: 'RS', name: 'Serbia', region: 'UK & Europe', lat: 44.0165, lng: 21.0059 },
  { code: 'SL', name: 'Sierra Leone', region: 'Africa', lat: 8.4606, lng: -11.7799 },
  { code: 'SG', name: 'Singapore', region: 'Asia-Pacific', lat: 1.3521, lng: 103.8198 },
  { code: 'SK', name: 'Slovakia', region: 'UK & Europe', lat: 48.669, lng: 19.699 },
  { code: 'SI', name: 'Slovenia', region: 'UK & Europe', lat: 46.1512, lng: 14.9955 },
  { code: 'SO', name: 'Somalia', region: 'Africa', lat: 5.1521, lng: 46.1996 },
  { code: 'ZA', name: 'South Africa', region: 'Africa', lat: -30.5595, lng: 22.9375, aliases: ['Cape Town', 'Johannesburg'] },
  { code: 'KR', name: 'South Korea', region: 'Asia-Pacific', lat: 35.9078, lng: 127.7669, aliases: ['Seoul', 'Korea'] },
  { code: 'SS', name: 'South Sudan', region: 'Africa', lat: 6.877, lng: 31.307 },
  { code: 'ES', name: 'Spain', region: 'UK & Europe', lat: 40.4637, lng: -3.7492, aliases: ['Madrid', 'Barcelona'] },
  { code: 'LK', name: 'Sri Lanka', region: 'Asia-Pacific', lat: 7.8731, lng: 80.7718 },
  { code: 'SD', name: 'Sudan', region: 'Africa', lat: 12.8628, lng: 30.2176 },
  { code: 'SR', name: 'Suriname', region: 'Latin America', lat: 3.9193, lng: -56.0278 },
  { code: 'SE', name: 'Sweden', region: 'UK & Europe', lat: 60.1282, lng: 18.6435, aliases: ['Stockholm'] },
  { code: 'CH', name: 'Switzerland', region: 'UK & Europe', lat: 46.8182, lng: 8.2275, aliases: ['Zurich', 'Geneva'] },
  { code: 'SY', name: 'Syria', region: 'Gulf & MENA', lat: 34.8021, lng: 38.9968 },
  { code: 'TW', name: 'Taiwan', region: 'Asia-Pacific', lat: 23.6978, lng: 120.9605, aliases: ['Taipei'] },
  { code: 'TJ', name: 'Tajikistan', region: 'Asia-Pacific', lat: 38.861, lng: 71.2761 },
  { code: 'TZ', name: 'Tanzania', region: 'Africa', lat: -6.369, lng: 34.8888 },
  { code: 'TH', name: 'Thailand', region: 'Asia-Pacific', lat: 15.87, lng: 100.9925, aliases: ['Bangkok'] },
  { code: 'TG', name: 'Togo', region: 'Africa', lat: 8.6195, lng: 0.8248 },
  { code: 'TT', name: 'Trinidad and Tobago', region: 'Latin America', lat: 10.6918, lng: -61.2225 },
  { code: 'TN', name: 'Tunisia', region: 'Gulf & MENA', lat: 33.8869, lng: 9.5375 },
  { code: 'TR', name: 'Turkey', region: 'Gulf & MENA', lat: 38.9637, lng: 35.2433, aliases: ['Turkiye', 'Istanbul', 'Ankara'] },
  { code: 'TM', name: 'Turkmenistan', region: 'Asia-Pacific', lat: 38.9697, lng: 59.5563 },
  { code: 'UG', name: 'Uganda', region: 'Africa', lat: 1.3733, lng: 32.2903 },
  { code: 'UA', name: 'Ukraine', region: 'UK & Europe', lat: 48.3794, lng: 31.1656, aliases: ['Kyiv'] },
  { code: 'UY', name: 'Uruguay', region: 'Latin America', lat: -32.5228, lng: -55.7658 },
  { code: 'UZ', name: 'Uzbekistan', region: 'Asia-Pacific', lat: 41.3775, lng: 64.5853 },
  { code: 'VE', name: 'Venezuela', region: 'Latin America', lat: 6.4238, lng: -66.5897 },
  { code: 'VN', name: 'Vietnam', region: 'Asia-Pacific', lat: 14.0583, lng: 108.2772, aliases: ['Ho Chi Minh', 'Hanoi'] },
  { code: 'YE', name: 'Yemen', region: 'Gulf & MENA', lat: 15.5527, lng: 48.5164 },
  { code: 'ZM', name: 'Zambia', region: 'Africa', lat: -13.1339, lng: 27.8493 },
  { code: 'ZW', name: 'Zimbabwe', region: 'Africa', lat: -19.0154, lng: 29.1549 },
];

export const REGION_CENTROIDS: Record<TargetRegion, { lat: number; lng: number }> = {
  'North America': { lat: 39.7392, lng: -104.9903 },
  'Latin America': { lat: -14.235, lng: -58.9253 },
  'UK & Europe': { lat: 51.5074, lng: 4.9 },
  'Gulf & MENA': { lat: 25.2048, lng: 51.5 },
  'Asia-Pacific': { lat: 22.3193, lng: 103.8198 },
  Africa: { lat: 4.5, lng: 21.5 },
  Global: { lat: 39.7392, lng: -104.9903 },
};

const TIMEZONE_HINTS: { match: string; lat: number; lng: number; country: string; code: string; region: TargetRegion }[] = [
  { match: 'dubai', lat: 25.2048, lng: 55.2708, country: 'United Arab Emirates', code: 'AE', region: 'Gulf & MENA' },
  { match: 'riyadh', lat: 24.7136, lng: 46.6753, country: 'Saudi Arabia', code: 'SA', region: 'Gulf & MENA' },
  { match: 'qatar', lat: 25.2854, lng: 51.531, country: 'Qatar', code: 'QA', region: 'Gulf & MENA' },
  { match: 'karachi', lat: 24.8607, lng: 67.0011, country: 'Pakistan', code: 'PK', region: 'Asia-Pacific' },
  { match: 'lahore', lat: 31.5204, lng: 74.3587, country: 'Pakistan', code: 'PK', region: 'Asia-Pacific' },
  { match: 'london', lat: 51.5074, lng: -0.1278, country: 'United Kingdom', code: 'GB', region: 'UK & Europe' },
  { match: 'paris', lat: 48.8566, lng: 2.3522, country: 'France', code: 'FR', region: 'UK & Europe' },
  { match: 'berlin', lat: 52.52, lng: 13.405, country: 'Germany', code: 'DE', region: 'UK & Europe' },
  { match: 'amsterdam', lat: 52.3676, lng: 4.9041, country: 'Netherlands', code: 'NL', region: 'UK & Europe' },
  { match: 'singapore', lat: 1.3521, lng: 103.8198, country: 'Singapore', code: 'SG', region: 'Asia-Pacific' },
  { match: 'tokyo', lat: 35.6762, lng: 139.6503, country: 'Japan', code: 'JP', region: 'Asia-Pacific' },
  { match: 'sydney', lat: -33.8688, lng: 151.2093, country: 'Australia', code: 'AU', region: 'Asia-Pacific' },
  { match: 'kolkata', lat: 22.5726, lng: 88.3639, country: 'India', code: 'IN', region: 'Asia-Pacific' },
  { match: 'toronto', lat: 43.6532, lng: -79.3832, country: 'Canada', code: 'CA', region: 'North America' },
  { match: 'sao_paulo', lat: -23.5505, lng: -46.6333, country: 'Brazil', code: 'BR', region: 'Latin America' },
  { match: 'new_york', lat: 40.7128, lng: -74.006, country: 'United States', code: 'US', region: 'North America' },
  { match: 'los_angeles', lat: 34.0522, lng: -118.2437, country: 'United States', code: 'US', region: 'North America' },
  { match: 'chicago', lat: 41.8781, lng: -87.6298, country: 'United States', code: 'US', region: 'North America' },
  { match: 'denver', lat: 39.7392, lng: -104.9903, country: 'United States', code: 'US', region: 'North America' },
];

export function findCountryByNameOrCode(input?: string): CountryOption | undefined {
  if (!input) return undefined;
  const q = input.trim().toLowerCase();
  if (!q) return undefined;
  return GLOBAL_COUNTRIES.find(
    (c) =>
      c.name.toLowerCase() === q ||
      c.code.toLowerCase() === q ||
      (c.aliases && c.aliases.some((a) => a.toLowerCase() === q))
  );
}

/**
 * Resolves accurate coordinates and country label for both newly tagged records
 * (with country/lat/lng) and legacy Firestore records (falling back to timezone or region).
 */
export function resolveGeoForRecord(record: {
  country?: string;
  countryCode?: string;
  lat?: number;
  lng?: number;
  timezone?: string;
  region?: TargetRegion;
}): {
  country: string;
  countryCode: string;
  lat: number;
  lng: number;
  region: TargetRegion;
} {
  if (
    typeof record.lat === 'number' &&
    typeof record.lng === 'number' &&
    !Number.isNaN(record.lat) &&
    !Number.isNaN(record.lng)
  ) {
    return {
      country: record.country || record.region || 'Global',
      countryCode: record.countryCode || '',
      lat: record.lat,
      lng: record.lng,
      region: record.region || 'Global',
    };
  }

  const matchedCountry =
    findCountryByNameOrCode(record.country) || findCountryByNameOrCode(record.countryCode);
  if (matchedCountry) {
    return {
      country: matchedCountry.name,
      countryCode: matchedCountry.code,
      lat: matchedCountry.lat,
      lng: matchedCountry.lng,
      region: record.region || matchedCountry.region,
    };
  }

  if (record.timezone) {
    const tzLower = record.timezone.toLowerCase();
    const tzHit = TIMEZONE_HINTS.find((h) => tzLower.includes(h.match));
    if (tzHit) {
      return {
        country: tzHit.country,
        countryCode: tzHit.code,
        lat: tzHit.lat,
        lng: tzHit.lng,
        region: record.region || tzHit.region,
      };
    }
  }

  const fallbackRegion = record.region || 'North America';
  const centroid = REGION_CENTROIDS[fallbackRegion] || REGION_CENTROIDS['North America'];
  return {
    country: record.country || fallbackRegion,
    countryCode: record.countryCode || '',
    lat: centroid.lat,
    lng: centroid.lng,
    region: fallbackRegion,
  };
}

export const COMMON_TIMEZONES: { value: string; label: string }[] = [
  { value: 'America/Denver', label: 'Mountain Time — Denver (UTC-7)' },
  { value: 'America/New_York', label: 'Eastern Time — New York (UTC-5)' },
  { value: 'America/Chicago', label: 'Central Time — Chicago (UTC-6)' },
  { value: 'America/Los_Angeles', label: 'Pacific Time — Los Angeles (UTC-8)' },
  { value: 'America/Toronto', label: 'Toronto (UTC-5)' },
  { value: 'America/Sao_Paulo', label: 'São Paulo (UTC-3)' },
  { value: 'Europe/London', label: 'London / GMT (UTC+0)' },
  { value: 'Europe/Paris', label: 'Central Europe — Paris / Berlin (UTC+1)' },
  { value: 'Europe/Istanbul', label: 'Istanbul (UTC+3)' },
  { value: 'Africa/Johannesburg', label: 'Johannesburg (UTC+2)' },
  { value: 'Asia/Dubai', label: 'Gulf Standard — Dubai (UTC+4)' },
  { value: 'Asia/Riyadh', label: 'Riyadh / Qatar (UTC+3)' },
  { value: 'Asia/Karachi', label: 'Pakistan — Karachi / Lahore (UTC+5)' },
  { value: 'Asia/Kolkata', label: 'India Standard Time (UTC+5:30)' },
  { value: 'Asia/Singapore', label: 'Singapore / Kuala Lumpur (UTC+8)' },
  { value: 'Asia/Tokyo', label: 'Tokyo / Seoul (UTC+9)' },
  { value: 'Australia/Sydney', label: 'Sydney / Melbourne (UTC+10)' },
  { value: 'UTC', label: 'Coordinated Universal Time (UTC)' },
];

export function detectLocalTimezone(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return tz || 'America/Denver';
  } catch {
    return 'America/Denver';
  }
}
