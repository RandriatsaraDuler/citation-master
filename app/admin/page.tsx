import { buttonVariants } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import Link from "next/link";


export default async function Page() {

  return (
  <>
   
    <Card>
      <CardHeader>
      <Link href="/" className= {buttonVariants({size:"lg", variant:"secondary"})}>
      /revenir a l'acceuil
    </Link>
      <CardTitle>URL : /AdminPage</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
    
    <Link href="/admin/articles/new" className= {buttonVariants({size:"lg", variant:"secondary"})}>
      Create Citation
    </Link>
    
      </CardContent>
    </Card>
  </>
  );

}