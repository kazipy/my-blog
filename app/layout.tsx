import type {Metadata} from "next";
import "./globals.css";
import Header from "./components/Header";
import Providers from "./providers";
export const metadata:Metadata={title:{default:"My Blog | Developer Journal",template:"%s | My Blog"},description:"A personal developer blog sharing experiences, tutorials and insights about React, Next.js and software development.",keywords:["My Blog","Next.js","React","Web Development","Programming"],authors:[{name:"My Blog"}]};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body><Providers><Header/>{children}</Providers></body></html>;}