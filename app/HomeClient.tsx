"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function HomeClient() {
	const [showModal, setShowModal] = useState(false);
	const [isExiting, setIsExiting] = useState(false);
	const [progress, setProgress] = useState(100);
	const MODAL_DURATION = 8000;
	const ANIMATION_DURATION = 300;

	const closeModal = () => {
		setIsExiting(true);
		setTimeout(() => {
			setShowModal(false);
			setIsExiting(false);
		}, ANIMATION_DURATION);
	};

	useEffect(() => {
		const showTimer = setTimeout(() => setShowModal(true), 500);
		return () => clearTimeout(showTimer);
	}, []);

	useEffect(() => {
		if (!showModal || isExiting) return;
		setProgress(100);
		const startTime = Date.now();
		const progressInterval = setInterval(() => {
			const elapsed = Date.now() - startTime;
			const remaining = Math.max(
				0,
				100 - (elapsed / MODAL_DURATION) * 100,
			);
			setProgress(remaining);
		}, 50);
		const closeTimer = setTimeout(() => closeModal(), MODAL_DURATION);
		return () => {
			clearInterval(progressInterval);
			clearTimeout(closeTimer);
		};
	}, [showModal, isExiting]);

	if (!showModal) return null;

	return (
		<div
			className={`fixed bottom-4 left-4 z-50 w-full max-w-sm transition-all duration-300 ease-out ${
				isExiting
					? "-translate-x-full opacity-0"
					: "translate-x-0 opacity-100"
			}`}
			style={{
				animation: isExiting ? "none" : "slideInLeft 0.3s ease-out",
			}}
		>
			<div className="overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black/5">
				<div className="h-1 w-full bg-gray-100">
					<div
						className="h-full bg-gradient-to-r from-pink-500 to-purple-500 transition-all duration-100 ease-linear"
						style={{ width: `${progress}%` }}
					/>
				</div>
				<div className="p-4">
					<div className="mb-3 flex items-start justify-between">
						<h3 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-gray-900">
							🌸 Dia das Mães
						</h3>
						<button
							onClick={closeModal}
							className="rounded-full p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								className="h-4 w-4"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
								strokeWidth={2}
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									d="M6 18L18 6M6 6l12 12"
								/>
							</svg>
						</button>
					</div>
					<div className="space-y-3">
						<div className="flex items-center gap-2 text-sm">
							<span className="rounded-full bg-pink-100 px-2 py-0.5 text-xs font-medium text-pink-700">
								⏰ Até 05/05
							</span>
							<span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
								🎉 -10% OFF
							</span>
						</div>
						<p className="text-sm text-gray-600">
							<strong>10% de desconto</strong> para as 10
							primeiras encomendas!
						</p>
						<div className="flex items-center gap-3">
							<a
								href="https://www.instagram.com/paranhos.ceramica"
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center gap-1.5 text-sm font-medium text-purple-600 hover:text-purple-700"
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									className="h-4 w-4"
									fill="currentColor"
									viewBox="0 0 24 24"
								>
									<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
								</svg>
								@paranhos.ceramica
							</a>
							<Link
								href="/pedido"
								onClick={closeModal}
								className="ml-auto rounded-lg bg-pink-500 px-4 py-1.5 text-sm font-medium text-white hover:bg-pink-600"
							>
								Pedir →
							</Link>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

const styles = `
@keyframes slideInLeft {
	from { transform: translateX(-100%); opacity: 0; }
	to { transform: translateX(0); opacity: 1; }
}
`;

if (typeof document !== "undefined") {
	const styleSheet = document.createElement("style");
	styleSheet.textContent = styles;
	document.head.appendChild(styleSheet);
}
