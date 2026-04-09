import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Pedido - Cerâmica Personalizada Dia das Mães",
	description:
		"Faça seu pedido de cerâmica personalizada para o Dia das Mães. Escolha cores de pele, vestido, cabelo, base e adicione texto personalizado. Apenas R$ 49,90 com 10% OFF nas 10 primeiras encomendas!",
	keywords: [
		"pedido cerâmica dia das mães",
		"encomendar cerâmica personalizada",
		"comprar boneca cerâmica",
		"presente dia das mães online",
		"cerâmica artesanal pedido",
	],
	alternates: {
		canonical: "https://ceramica-dia-das-maes.vercel.app/pedido",
	},
	openGraph: {
		title: "Peça sua Cerâmica Personalizada - Dia das Mães 2026",
		description:
			"Personalize sua cerâmica: escolha cores de pele, vestido, cabelo e base. Encomendas até 05/05/2026.",
		type: "website",
	},
};

export default function PedidoLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return <>{children}</>;
}
