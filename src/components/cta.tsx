import React from "react";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link"

interface CTAProps {
  title: string;
  body: string;
  buttonText1?: string;
  buttonLink1?: string;
  buttonText2?: string;
  buttonLink2?: string;
  buttonText3?: string;
  buttonLink3?: string;
}

const CTA: React.FC<CTAProps> = ({title, body, buttonText1, buttonLink1 = "/contact", buttonText2, buttonLink2 = "/contact", buttonText3, buttonLink3 = "/contact"}) => {

  return (
    <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-white mb-6">{title}</h2>
        <p className="text-xl text-purple-100 mb-8">{body}</p>
      </div>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href={buttonLink1}>
        <Button
          variant="outline"
          className="border-white text-white hover:bg-white hover:text-purple-600 rounded-full px-8 py-3 text-lg bg-transparent"
        >
          {buttonText1}
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
        </Link>
        {buttonText2 && (
          <Link href={buttonLink2}>
          <Button
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-purple-600 rounded-full px-8 py-3 text-lg bg-transparent"
          >
            {buttonText2}
          </Button>
          </Link>
        )}
        {buttonText3 && (
          <Link href={buttonLink3}>
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-purple-600 rounded-full px-8 py-3 text-lg bg-transparent"
          >
            {buttonText3}
          </Button>
          </Link>
        )}
      </div>
    </section>
  );
};

export default CTA;
