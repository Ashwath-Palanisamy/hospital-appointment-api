// src/patients.ts
import prisma from './lib/prisma';

// Create
export async function createPatient(data: {
name: string;
email: string;
phone?: string;
dateOfBirth?: Date;
}) {
return prisma.patient.create({ data });
}

// Read one
export async function getPatient(id: number) {
const patient = await prisma.patient.findUnique({ where: { id } });
if (patient === null) throw new Error('Patient not found');
return patient;
}

// Read many: search by name fragment, ignoring upper and lower case
export async function searchPatients(nameFragment: string) {
return prisma.patient.findMany({
  where: { name: { contains: nameFragment, mode: 'insensitive' } },
  orderBy: { name: 'asc' },
});
}

// Update
export async function updatePatientPhone(id: number, phone: string) {
return prisma.patient.update({ where: { id }, data: { phone } });
}

// Delete: cascades to appointments automatically (ON DELETE CASCADE)
export async function deletePatient(id: number) {
return prisma.patient.delete({ where: { id } });
}
