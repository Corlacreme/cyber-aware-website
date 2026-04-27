// src/components/community/ResourcesList.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { communityResources } from "@/src/lib/data/community-resources";
import Image from "next/image";

export function ResourcesList() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-500">
      {communityResources.map((resource, index) => (
        <Card key={index} className="overflow-hidden hover:shadow-lg transition-all duration-300 group border-muted">
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src={resource.imageSrc}
              alt={resource.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              width={400}
              height={300}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
            <div className="absolute bottom-4 left-4 text-4xl shadow-sm">
              {resource.icon}
            </div>
          </div>
          <CardHeader>
            <CardTitle className="text-xl group-hover:text-purple-600 transition-colors">
              {resource.title}
            </CardTitle>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {resource.description}
            </p>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full" variant="outline">
              <Link href={resource.link || "#"}>
                Access Resource <ExternalLink className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
