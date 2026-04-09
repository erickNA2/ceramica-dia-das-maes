import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
	variable: "--font-playfair",
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
});

const inter = Inter({
	variable: "--font-inter",
	subsets: ["latin"],
	weight: ["300", "400", "500", "600"],
});

const siteUrl = "https://ceramicamaes.com.br";

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: {
		default: "Cerâmicas Personalizadas Dia das Mães | Leo Paranhos Art",
		template: "%s | Leo Paranhos Art",
	},
	description:
		"Presenteie sua mãe com cerâmicas artesanais personalizadas. Escolha cores de pele, vestido, cabelo e base. Peças únicas feitas com amor para o Dia das Mães 2026. 10% OFF nas 10 primeiras encomendas!",
	keywords: [
		"cerâmica dia das mães",
		"presente dia das mães",
		"cerâmica personalizada",
		"boneca cerâmica",
		"artesanato dia das mães",
		"presente artesanal",
		"cerâmica artesanal",
		"lembrança dia das mães",
		"presente original mãe",
		"artes decorativas cerâmica",
		"leo paranhos art",
	],
	authors: [{ name: "Leo Paranhos" }],
	creator: "Leo Paranhos",
	publisher: "Leo Paranhos Art",
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	openGraph: {
		type: "website",
		locale: "pt_BR",
		url: "https://ceramica-dia-das-maes.vercel.app",
		siteName: "Leo Paranhos Art - Cerâmicas Personalizadas",
		title: "Cerâmicas Personalizadas Dia das Mães | 10% OFF",
		description:
			"Presenteie sua mãe com cerâmicas artesanais únicas. Personalize cores de pele, vestido, cabelo e base. Encomendas até 05/05/2026.",
		images: [
			{
				url: "/og-image.jpg",
				width: 1200,
				height: 630,
				alt: "Cerâmicas personalizadas para o Dia das Mães - Leo Paranhos Art",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Cerâmicas Personalizadas Dia das Mães | 10% OFF",
		description:
			"Presenteie sua mãe com cerâmicas artesanais únicas. Personalize cores de pele, vestido, cabelo e base.",
		images: ["/og-image.jpg"],
		creator: "@leoparanhos.art",
	},
	alternates: {
		canonical: "https://ceramica-dia-das-maes.vercel.app",
	},
	verification: {
		google: "your-google-verification-code", // Add when available
	},
};

const structuredData = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "Organization",
			name: "Leo Paranhos Art",
			url: "https://ceramica-dia-das-maes.vercel.app",
			logo: "https://ceramica-dia-das-maes.vercel.app/logo.png",
			sameAs: ["https://instagram.com/leoparanhos.art"],
			contactPoint: {
				"@type": "ContactPoint",
				contactType: "Vendas",
				availableLanguage: "Portuguese",
			},
		},
		{
			"@type": "Product",
			name: "Cerâmica Personalizada Dia das Mães",
			description:
				"Boneca cerâmica artesanal personalizada com cores de pele, vestido, cabelo e base. Presente único para o Dia das Mães.",
			brand: {
				"@type": "Brand",
				name: "Leo Paranhos Art",
			},
			offers: {
				"@type": "Offer",
				price: "49.90",
				priceCurrency: "BRL",
				availability: "https://schema.org/InStock",
				priceValidUntil: "2026-05-05",
				description: "10% de desconto nas 10 primeiras encomendas",
			},
			sku: "CERAMICA-MAE-2026",
			category: "Artesanato > Cerâmica > Decoração",
			audience: {
				"@type": "PeopleAudience",
				suggestedGender: "female",
				suggestedMinAge: 18,
			},
			occasion: "Dia das Mães",
		},
	],
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="pt-BR"
			className={`${playfair.variable} ${inter.variable} h-full font-sans antialiased`}
		>
			<head>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(structuredData),
					}}
				/>
			</head>
			<body className="min-h-full flex flex-col">{children}</body>
		</html>
	);
}
