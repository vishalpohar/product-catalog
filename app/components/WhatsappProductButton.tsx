import Image from "next/image";
import { Product } from "../types/product";

type Props = {
  product: Product;
};

export default function WhatsappProductButton({ product }: Props) {
  const message = `
    HI,

    I'm interested in:

    ${product.title}

    Price: $${product.price}
    `;

  const url = `https://wa.me/918790428019?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-green-600 hover:bg-green-700">
      <Image src="/whatsapp.svg" alt="WhatsApp" width={30} height={30} />
      Enquire on WhatsApp
    </a>
  );
}
