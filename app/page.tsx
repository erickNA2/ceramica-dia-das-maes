import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
	title: "Cerâmicas Personalizadas para o Dia das Mães | 10% OFF",
	description:
		"Presenteie sua mãe com cerâmicas artesanais únicas. Personalize cores de pele, vestido, cabelo e base. Encomendas até 05/05/2026 com 10% de desconto nas 10 primeiras encomendas!",
	alternates: {
		canonical: "https://ceramicamaes.com.br",
	},
};

export default function Home() {
	return (
		<>
			<HomeContent />
			<HomeClient />
		</>
	);
}

function HomeContent() {
	return (
		<div className="flex min-h-screen flex-col bg-gradient-to-b from-pink-50 to-white font-[family-name:var(--font-inter)]">
			<main className="flex flex-1 flex-col items-center justify-center px-4 py-8">
				<div className="w-full max-w-xl">
					{/* Hero Image */}
					<figure className="mb-6 overflow-hidden rounded-xl shadow-lg">
						<div className="relative aspect-[16/9] w-full">
							<Image
								src="/ceramicas.png"
								alt="Bonecas cerâmicas artesanais personalizadas para presente do Dia das Mães - Diversas opções de cores de pele, vestido e cabelo"
								fill
								className="object-cover object-bottom"
								priority
								sizes="(max-width: 768px) 100vw, 600px"
							/>
							<span className="absolute right-2 top-2 rounded bg-black/50 px-2 py-0.5 text-[10px] text-white/90 backdrop-blur-sm">
								Imagem ilustrativa
							</span>
						</div>
						<figcaption className="sr-only">
							Coleção de cerâmicas personalizadas artesanais para
							o Dia das Mães 2026
						</figcaption>
					</figure>

					<article className="text-center">
						<h1 className="font-[family-name:var(--font-playfair)] mb-2 text-3xl font-semibold text-gray-900 md:text-4xl">
							Presente de Dia das Mães Personalizado
						</h1>
						<p className="mb-2 text-lg font-medium text-pink-600">
							✨ Cerâmicas Artesanais Únicas
						</p>
						<p className="mb-6 text-base text-gray-600">
							Presenteie quem você ama com uma peça artesanal
							exclusiva. Escolha as cores de pele, vestido,
							cabelo, base e adicione um texto personalizado.
							Encomendas até 05 de Maio!
						</p>

						<div className="mb-6">
							<span className="font-[family-name:var(--font-playfair)] text-2xl font-semibold text-pink-600">
								R$ 49,90
							</span>
							<span className="text-sm text-gray-500">
								{" "}
								cada peça
							</span>
							<span className="ml-2 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
								10% OFF - 10 primeiras!
							</span>
						</div>

						<Link
							href="/pedido"
							className="inline-flex items-center justify-center gap-2 rounded-full bg-pink-500 px-8 py-3 text-base font-semibold text-white shadow-md transition-all hover:bg-pink-600 hover:shadow-lg"
							aria-label="Personalizar pedido de cerâmica para Dia das Mães"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								className="h-5 w-5"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
								strokeWidth={2}
								aria-hidden="true"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
								/>
							</svg>
							Personalizar Meu Presente
						</Link>

						<section className="mt-6 space-y-2">
							<h2 className="sr-only">Como funciona</h2>
							<p className="text-xs text-gray-500">
								✓ Escolha cores de pele, vestido, cabelo e base
							</p>
							<p className="text-xs text-gray-500">
								✓ Adicione texto personalizado (até 12
								caracteres)
							</p>
							<p className="text-xs text-gray-500">
								✓ Pedido via WhatsApp com todas as
								especificações
							</p>
						</section>
					</article>

					{/* SEO Rich Content Section */}
					<section className="mt-8 border-t border-pink-100 pt-6 text-center">
						<h2 className="mb-3 font-[family-name:var(--font-playfair)] text-lg font-semibold text-gray-800">
							Por que escolher nossas cerâmicas?
						</h2>
						<div className="grid gap-3 text-sm text-gray-600 sm:grid-cols-2">
							<div className="rounded-lg bg-pink-50 p-3">
								<strong className="block text-pink-700">
									100% Personalizável
								</strong>
								<span>Escolha cada detalhe da peça</span>
							</div>
							<div className="rounded-lg bg-pink-50 p-3">
								<strong className="block text-pink-700">
									Feito à Mão
								</strong>
								<span>Artesanato de qualidade</span>
							</div>
							<div className="rounded-lg bg-pink-50 p-3">
								<strong className="block text-pink-700">
									Entrega Garantida
								</strong>
								<span>Receba antes do Dia das Mães</span>
							</div>
							<div className="rounded-lg bg-pink-50 p-3">
								<strong className="block text-pink-700">
									Presente Único
								</strong>
								<span>Especial e exclusivo</span>
							</div>
						</div>
					</section>
				</div>
			</main>

			<footer
				className="py-4 text-center text-xs text-gray-500"
				role="contentinfo"
			>
				<p>
					© 2026 Leo Paranhos Art — Cerâmicas Personalizadas para o
					Dia das Mães
				</p>
				<p className="mt-1">Encomendas até 05 de Maio de 2026</p>
			</footer>
		</div>
	);
}
