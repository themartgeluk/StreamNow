import type {Metadata} from "next"; import "./globals.css"; import {Header} from "@/components/Header"; import {Footer} from "@/components/Footer";
export const metadata:Metadata={title:{default:"StreamNow — Find your next favorite",template:"%s · StreamNow"},description:"A considered guide to movies, series and stories worth watching.",metadataBase:new URL(process.env.NEXT_PUBLIC_APP_URL||"http://localhost:3000")};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/><main>{children}</main><Footer/></body></html>}
