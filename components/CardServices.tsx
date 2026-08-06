import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import Link from "next/link";
import { DataServices } from "@/data/Services";

export const CardServices = () => {
    return (
        <>
            {
                DataServices.map((service, index) => (
                    // Was a Card with onClick={() => router.push(...)}, which rendered a
                    // non-focusable <div> - unreachable by keyboard. Link also lets this
                    // whole component stay server-rendered.
                    <Link key={index} href={service.url} className="block">
                        <Card
                            className="border border-gray-200 shadow-md transition-transform transform hover:scale-105 hover:shadow-lg cursor-pointer"
                        >
                            <CardHeader className="flex flex-row items-center gap-4">
                                {service.icon}
                                <CardTitle>{service.name}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600 text-sm">{service.shortDescription}</p>
                            </CardContent>
                        </Card>
                    </Link>
                ))
            }
        </>
    )
}
