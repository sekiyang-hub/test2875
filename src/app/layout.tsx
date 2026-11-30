import type { Metadata } from 'next';
import { Header, Footer } from '@/components/clinic-ui';
import { clinic, siteURL } from '@/config/clinic';
import './globals.css';
import { ClinicSchema } from '@/components/structured-data';
import { ClinicStatus } from '@/components/clinic-status';
import {AppointmentPopup} from '@/components/appointment-popup';
export const metadata:Metadata = { title:{default:clinic.name,template:`%s | ${clinic.name}`},description:'행운치과의원 진료시간, 의료진 및 위치 안내',metadataBase:siteURL?new URL(siteURL):undefined, manifest:'/manifest.webmanifest',icons:{icon:[{url:'/favicon.ico?v=lucky1',sizes:'any'},{url:'/icon-192.png?v=lucky1',type:'image/png',sizes:'192x192'},{url:'/icon-512.png?v=lucky1',type:'image/png',sizes:'512x512'}],apple:{url:'/apple-touch-icon.png?v=lucky1',sizes:'180x180'}}, verification:{google:'QDDaVDaIDSPgSkf6TRvbWn750EcJ57JkNuU0zTc3buk'}, other:{'naver-site-verification':'ae015cd15a19d94191afde23e1f367bff3fda723'} };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="ko"><body><a className="skip" href="#main">본문 바로가기</a><ClinicSchema/><Header/><ClinicStatus/><main id="main">{children}</main><Footer/><AppointmentPopup/></body></html>; }
