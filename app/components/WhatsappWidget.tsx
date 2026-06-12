import Image from "next/image";

export default function WhatsappWidget() {
  const phone = "918790428019";
  const message = "Hi, I'm intereseted in your products.";

  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-12 h-12 rounded-full bg-green-500 text-white shadow-lg hover:scale-110 transition"
      aria-label="Chat on WhatsApp">
      <Image src="/whatsapp.svg" alt="whatsApp" width={30} height={30} />
    </a>
  );
}
