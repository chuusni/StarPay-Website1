import "./globals.css";
import type {Metadata} from "next";
import {Figtree} from "next/font/google";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const figtree = Figtree({
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "StarPay - Payment Solutions",
    description: "Modern payment solutions for your business",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning className="scroll-smooth">
            <body className={`${figtree.className} antialiased`}>
                {/* Header */}
                <Header />
                {children}
                {/* Footer */}
                <Footer />
                <Script id="onwebchat">
                    {`
                        var onWebChat={ar:[], set: function(a,b){if (typeof onWebChat_==='undefined'){this.ar.
                        push([a,b]);}else{onWebChat_.set(a,b);}},get:function(a){return(onWebChat_.get(a));},
                        w:(function(){ var ga=document.createElement('script'); ga.type = 'text/javascript';
                        ga.async=1;ga.src=('https:'==document.location.protocol?'https:':'http:') + 
                        '//www.onwebchat.com/clientchat/465640ae4cc9f438ee8b6fcf824ae035';var s=
                        document.getElementsByTagName('script')[0];s.parentNode.insertBefore(ga,s);})()}
                    `}
                </Script>
            </body>
        </html>
    );
}
