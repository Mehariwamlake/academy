'use client'
import { fetchAllScholars } from '@/features/home/db/scholar';
import { useEffect, useState } from 'react'
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";

type Scholar ={
    id: string;
    name: string;
    email: string;
    PhoneNumber: string;
    interstedProgram: string;
    schedule: string;
}

function Page() {
    const [scholars, setScholar] = useState<Scholar[]>([]); // ✅ Use type Purchase[]
    
        useEffect(() => {
            async function loadscholar() {
                const data: Scholar[] = await fetchAllScholars(); // ✅ Ensure fetched data is typed
                setScholar(data);
            }
            loadscholar();
        }, []);
  return (
    <div>
            <h2 className="text-xl font-bold mb-4">Pending Purchases</h2>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Phone Number</TableHead>
                        <TableHead>Intersted Program</TableHead>
                        <TableHead>Schedule</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {scholars.map((scholar) => (
                        <TableRow key={scholar.id}>
                            <TableCell>{scholar.name}</TableCell>
                            <TableCell>{scholar.email}</TableCell>
                            <TableCell>{scholar.PhoneNumber}</TableCell>
                            <TableCell>{scholar.interstedProgram}</TableCell>
                            <TableCell>{scholar.schedule}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
  )
}

export default Page