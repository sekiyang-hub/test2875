export const clinic = {
  name: '행운치과의원', doctorName: '양세기',
  address: { region: '인천광역시', district: '연수구', locality: '연수동', full: '인천광역시 연수구 먼우금로222번길 35, 이레하이니스 102동 B01호' },
  phone: '010-3915-2875', reservationURL: 'https://booking.naver.com/booking/13/bizes/679753', naverMapURL: '', kakaoMapURL: '', kakaoURL: 'https://pf.kakao.com/_xaxaQXG/chat',
  googleMapURL: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('인천광역시 연수구 먼우금로222번길 35')}`,
  googleDirectionsURL: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent('인천광역시 연수구 먼우금로222번길 35')}`,
  naverDirectionsURL: `https://map.naver.com/p/search/${encodeURIComponent('인천광역시 연수구 먼우금로222번길 35')}`,
  kakaoDirectionsURL: `https://map.kakao.com/link/to/${encodeURIComponent('행운치과의원')},37.4161353,126.6792909`,
  tmapDirectionsURL: `tmap://route?goalname=${encodeURIComponent('행운치과의원')}&goalx=126.6792909&goaly=37.4161353&rGoName=${encodeURIComponent('행운치과의원')}&rGoX=126.6792909&rGoY=37.4161353`,
  googleMapEmbedURL: `https://maps.google.com/maps?q=${encodeURIComponent('인천광역시 연수구 먼우금로222번길 35')}&hl=ko&z=17&output=embed`,
  directionsLabel: '행운치과의원 · 이레하이니스 102동 B01호', parking: '', transit: '구글 지도에서 출발지를 입력해 대중교통 또는 도보 경로를 확인하세요.', coordinates: { latitude: 37.4161353, longitude: 126.6792909 } as { latitude: number; longitude: number } | null,
  hours: [
    { label: '평일 · 월요일–금요일', open: '10:00', close: '21:00', days: ['Monday','Tuesday','Wednesday','Thursday','Friday'] },
    { label: '토요일 · 일요일 · 공휴일', open: '10:00', close: '17:00', days: ['Saturday','Sunday'] },
  ],
  photos: { hero: '/images/clinic-placeholder.svg', doctor: '/images/doctor-yang-seki.jpg' },
  contentVerified: true,
};
export const addressText = clinic.address.full || `${clinic.address.region} ${clinic.address.district} ${clinic.address.locality}`;
export const siteURL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.dental365.net';

