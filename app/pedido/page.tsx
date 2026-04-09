"use client";

import Image from "next/image";
import { useState } from "react";

interface CeramicItem {
	id: number;
	skinColor: string;
	dressColor: string;
	hairColor: string;
	baseColor: string;
	customText: string;
}

const skinColors = [
	{ name: "Clara", value: "clara", class: "bg-[#f5d5c0]" },
	{ name: "Média", value: "media", class: "bg-[#c68642]" },
	{ name: "Escura", value: "escura", class: "bg-[#5c3a2e]" },
];

const dressColors = [
	{ name: "Vermelho", value: "vermelho", class: "bg-red-500" },
	{ name: "Azul", value: "azul", class: "bg-blue-500" },
	{ name: "Rosa", value: "rosa", class: "bg-pink-400" },
	{ name: "Verde", value: "verde", class: "bg-green-500" },
	{ name: "Amarelo", value: "amarelo", class: "bg-yellow-400" },
	{ name: "Roxo", value: "roxo", class: "bg-purple-500" },
	{
		name: "Branco",
		value: "branco",
		class: "bg-white border-2 border-gray-300",
	},
	{ name: "Preto", value: "preto", class: "bg-gray-900" },
];

const hairColors = [
	{ name: "Loiro", value: "loiro", class: "bg-yellow-300" },
	{ name: "Castanho Claro", value: "castanho-claro", class: "bg-[#8b5a2b]" },
	{
		name: "Castanho Escuro",
		value: "castanho-escuro",
		class: "bg-[#3d2314]",
	},
	{ name: "Preto", value: "preto", class: "bg-black" },
	{ name: "Ruivo", value: "ruivo", class: "bg-orange-600" },
	{ name: "Grisalho", value: "grisalho", class: "bg-gray-400" },
];

const baseColors = [
	{
		name: "Madeira Natural",
		value: "madeira-natural",
		class: "bg-[#d4a574]",
	},
	{ name: "Madeira Escura", value: "madeira-escura", class: "bg-[#5c4033]" },
	{
		name: "Branco",
		value: "branco",
		class: "bg-white border-2 border-gray-300",
	},
	{ name: "Preto", value: "preto", class: "bg-gray-900" },
	{ name: "Cinza", value: "cinza", class: "bg-gray-500" },
	{ name: "Dourado", value: "dourado", class: "bg-yellow-500" },
];

export default function PedidoPage() {
	const [quantity, setQuantity] = useState(1);
	const [items, setItems] = useState<CeramicItem[]>([
		{
			id: 1,
			skinColor: "media",
			dressColor: "rosa",
			hairColor: "castanho-claro",
			baseColor: "madeira-natural",
			customText: "",
		},
	]);

	const handleQuantityChange = (newQuantity: number) => {
		setQuantity(newQuantity);
		setItems((prev) => {
			if (newQuantity > prev.length) {
				const newItems = [...prev];
				for (let i = prev.length; i < newQuantity; i++) {
					newItems.push({
						id: i + 1,
						skinColor: "media",
						dressColor: "rosa",
						hairColor: "castanho-claro",
						baseColor: "madeira-natural",
						customText: "",
					});
				}
				return newItems;
			} else {
				return prev.slice(0, newQuantity);
			}
		});
	};

	const updateItem = (
		id: number,
		field: keyof CeramicItem,
		value: string,
	) => {
		setItems((prev) =>
			prev.map((item) =>
				item.id === id ? { ...item, [field]: value } : item,
			),
		);
	};

	const generateWhatsAppMessage = () => {
		let message =
			"Olá! Gostaria de fazer um pedido de cerâmica para o Dia das Mães \n\n";
		message += ` Quantidade: ${quantity} unidade(s)\n`;
		message += ` Total: ${formatPrice(total)}\n\n`;
		message += " Detalhes de cada peça:\n";

		items.forEach((item, index) => {
			const skin = skinColors.find(
				(c) => c.value === item.skinColor,
			)?.name;
			const dress = dressColors.find(
				(c) => c.value === item.dressColor,
			)?.name;
			const hair = hairColors.find(
				(c) => c.value === item.hairColor,
			)?.name;
			const base = baseColors.find(
				(c) => c.value === item.baseColor,
			)?.name;

			message += `\n${index + 1}ª Peça:\n`;
			message += `    Pele: ${skin}\n`;
			message += `    Vestido: ${dress}\n`;
			message += `    Cabelo: ${hair}\n`;
			message += `    Base: ${base}\n`;
			if (item.customText.trim()) {
				message += `    Texto: "${item.customText}"\n`;
			}
		});

		message += "\nAguardo retorno para confirmar o pedido. Obrigada!";
		return encodeURIComponent(message);
	};

	const UNIT_PRICE = 49.9;

	const formatPrice = (price: number) => {
		return price.toLocaleString("pt-BR", {
			style: "currency",
			currency: "BRL",
		});
	};

	const handleOrder = () => {
		const phoneNumber = "+556297024000";
		const message = generateWhatsAppMessage();
		window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
	};

	const total = quantity * UNIT_PRICE;

	return (
		<div className="min-h-screen bg-gradient-to-b from-pink-50 to-white font-[family-name:var(--font-inter)]">
			{/* Header */}
			<header className="bg-white/80 backdrop-blur-sm shadow-sm">
				<div className="mx-auto max-w-3xl px-4 py-4">
					<h1 className="text-center font-[family-name:var(--font-playfair)] text-2xl font-semibold text-pink-600 md:text-3xl">
						Paranhos Cêramicas
					</h1>
					<p className="mt-1 text-center text-sm text-gray-600">
						Presenteie quem você ama com uma peça única
					</p>
				</div>
			</header>

			<main className="mx-auto max-w-3xl px-4 py-4">
				{/* Hero Image */}
				<div className="mb-4 overflow-hidden rounded-xl bg-white shadow-md">
					<div className="relative aspect-[16/9] w-full">
						<Image
							src="/ceramicas.png"
							alt="Cerâmicas decorativas para o Dia das Mães"
							fill
							className="object-cover object-bottom"
							priority
						/>
						<span className="absolute right-2 top-2 rounded bg-black/50 px-2 py-0.5 text-[10px] text-white/90 backdrop-blur-sm">
							Imagem ilustrativa
						</span>
					</div>
					<div className="p-4 text-center">
						<h2 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-gray-800 md:text-xl">
							Cerâmicas Personalizadas para o Dia das Mães
						</h2>
						<p className="mt-1 text-sm text-gray-600">
							Escolha as cores de pele, vestido e cabelo para cada
							peça
						</p>
					</div>
				</div>

				{/* Order Form */}
				<div className="rounded-xl bg-white p-4 shadow-md md:p-6">
					<div className="mb-4 flex items-center justify-between">
						<h3 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-gray-800">
							Configure seu Pedido
						</h3>
						<span className="rounded-full bg-pink-100 px-3 py-1 text-sm font-medium text-pink-700">
							{formatPrice(UNIT_PRICE)} cada
						</span>
					</div>

					{/* Quantity Selector */}
					<div className="mb-4">
						<div className="flex items-center justify-between">
							<label className="text-sm font-medium text-gray-700">
								Quantidade:
							</label>
							<span className="text-sm text-gray-500">
								Total:{" "}
								<span className="font-semibold text-pink-600">
									{formatPrice(total)}
								</span>
							</span>
						</div>
						<div className="mt-2 flex items-center gap-3">
							<button
								onClick={() =>
									handleQuantityChange(
										Math.max(1, quantity - 1),
									)
								}
								className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 text-pink-600 transition-colors hover:bg-pink-200"
								disabled={quantity <= 1}
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									className="h-5 w-5"
									viewBox="0 0 20 20"
									fill="currentColor"
								>
									<path
										fillRule="evenodd"
										d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
										clipRule="evenodd"
									/>
								</svg>
							</button>
							<span className="min-w-[2.5rem] text-center text-black text-lg font-semibold">
								{quantity}
							</span>
							<button
								onClick={() =>
									handleQuantityChange(
										Math.min(10, quantity + 1),
									)
								}
								className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 text-pink-600 transition-colors hover:bg-pink-200"
								disabled={quantity >= 10}
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									className="h-5 w-5"
									viewBox="0 0 20 20"
									fill="currentColor"
								>
									<path
										fillRule="evenodd"
										d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
										clipRule="evenodd"
									/>
								</svg>
							</button>
						</div>
					</div>

					{/* Item Configuration */}
					<div className="space-y-3">
						{items.map((item, index) => (
							<div
								key={item.id}
								className="rounded-lg border border-pink-100 bg-pink-50/50 p-3 md:p-4"
							>
								<div className="mb-3 flex items-center justify-between">
									<h4 className="font-[family-name:var(--font-playfair)] text-base font-medium text-gray-800">
										Peça {index + 1}
									</h4>
									<span className="text-sm text-gray-500">
										{formatPrice(UNIT_PRICE)}
									</span>
								</div>

								<div className="grid gap-4 md:grid-cols-2">
									{/* Skin Color & Base Color - Column 1 */}
									<div className="space-y-3">
										<div>
											<label className="mb-1 block text-xs font-medium text-gray-600">
												Pele
											</label>
											<div className="flex flex-wrap gap-1.5">
												{skinColors.map((color) => (
													<button
														key={color.value}
														onClick={() =>
															updateItem(
																item.id,
																"skinColor",
																color.value,
															)
														}
														className={`h-7 w-7 rounded-full ${color.class} ring-2 ring-offset-1 transition-all ${
															item.skinColor ===
															color.value
																? "ring-pink-500"
																: "ring-transparent hover:ring-gray-300"
														}`}
														title={color.name}
													/>
												))}
											</div>
											<span className="mt-0.5 block text-[10px] text-gray-500">
												{
													skinColors.find(
														(c) =>
															c.value ===
															item.skinColor,
													)?.name
												}
											</span>
										</div>

										<div>
											<label className="mb-1 block text-xs font-medium text-gray-600">
												Base
											</label>
											<div className="flex flex-wrap gap-1.5">
												{baseColors.map((color) => (
													<button
														key={color.value}
														onClick={() =>
															updateItem(
																item.id,
																"baseColor",
																color.value,
															)
														}
														className={`h-7 w-7 rounded-full ${color.class} ring-2 ring-offset-1 transition-all ${
															item.baseColor ===
															color.value
																? "ring-pink-500"
																: "ring-transparent hover:ring-gray-300"
														}`}
														title={color.name}
													/>
												))}
											</div>
											<span className="mt-0.5 block text-[10px] text-gray-500">
												{
													baseColors.find(
														(c) =>
															c.value ===
															item.baseColor,
													)?.name
												}
											</span>
										</div>
									</div>

									{/* Dress Color & Hair Color - Column 2 */}
									<div className="space-y-3">
										<div>
											<label className="mb-1 block text-xs font-medium text-gray-600">
												Vestido
											</label>
											<div className="flex flex-wrap gap-1.5">
												{dressColors.map((color) => (
													<button
														key={color.value}
														onClick={() =>
															updateItem(
																item.id,
																"dressColor",
																color.value,
															)
														}
														className={`h-7 w-7 rounded-full ${color.class} ring-2 ring-offset-1 transition-all ${
															item.dressColor ===
															color.value
																? "ring-pink-500"
																: "ring-transparent hover:ring-gray-300"
														}`}
														title={color.name}
													/>
												))}
											</div>
											<span className="mt-0.5 block text-[10px] text-gray-500">
												{
													dressColors.find(
														(c) =>
															c.value ===
															item.dressColor,
													)?.name
												}
											</span>
										</div>

										<div>
											<label className="mb-1 block text-xs font-medium text-gray-600">
												Cabelo
											</label>
											<div className="flex flex-wrap gap-1.5">
												{hairColors.map((color) => (
													<button
														key={color.value}
														onClick={() =>
															updateItem(
																item.id,
																"hairColor",
																color.value,
															)
														}
														className={`h-7 w-7 rounded-full ${color.class} ring-2 ring-offset-1 transition-all ${
															item.hairColor ===
															color.value
																? "ring-pink-500"
																: "ring-transparent hover:ring-gray-300"
														}`}
														title={color.name}
													/>
												))}
											</div>
											<span className="mt-0.5 block text-[10px] text-gray-500">
												{
													hairColors.find(
														(c) =>
															c.value ===
															item.hairColor,
													)?.name
												}
											</span>
										</div>
									</div>
								</div>

								{/* Custom Text - Full Width */}
								<div className="mt-3">
									<label className="mb-1 block text-xs font-medium text-gray-600">
										Texto Personalizado (opcional, max 12
										caracteres)
									</label>
									<input
										type="text"
										value={item.customText}
										onChange={(e) => {
											if (e.target.value.length <= 12) {
												updateItem(
													item.id,
													"customText",
													e.target.value,
												);
											}
										}}
										placeholder="Ex: Te amo, Mãe!"
										className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none text-black transition-colors focus:border-pink-500 focus:ring-1 focus:ring-pink-500"
										maxLength={12}
									/>
									<span className="mt-0.5 block text-right text-[10px] text-gray-400">
										{item.customText.length}/20
									</span>
								</div>
							</div>
						))}
					</div>

					{/* WhatsApp CTA */}
					<div className="mt-6 border-t border-gray-200 pt-4">
						<div className="mb-4 flex items-center justify-between rounded-lg bg-gray-50 p-3">
							<div>
								<span className="text-sm text-gray-600">
									{quantity} peça(s)
								</span>
								<p className="text-xs text-gray-500">
									Personalizadas com as cores selecionadas
								</p>
							</div>
							<div className="text-right">
								<span className="text-xs text-gray-500">
									Total
								</span>
								<p className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-pink-600">
									{formatPrice(total)}
								</p>
							</div>
						</div>

						<button
							onClick={handleOrder}
							className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-500 px-4 py-3 text-base font-semibold text-white shadow-md transition-all hover:bg-green-600 hover:shadow-lg"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								className="h-5 w-5"
								fill="currentColor"
								viewBox="0 0 24 24"
							>
								<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.13 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
							</svg>
							Pedir via WhatsApp
						</button>

						<p className="mt-3 text-center text-xs text-gray-500">
							Ao clicar, você será redirecionado para o WhatsApp
							com os detalhes do seu pedido preenchidos.
						</p>
					</div>
				</div>
			</main>

			{/* Footer */}
			<footer className="mt-8 bg-white py-4">
				<div className="mx-auto max-w-3xl px-4 text-center text-xs text-gray-500">
					<p>
						© 2026 Leo Paranhos — Feito com 💕 para o Dia das Mães
					</p>
				</div>
			</footer>
		</div>
	);
}
