// src/doctors.ts
import prisma from './lib/prisma';
import { Prisma } from '../generated/prisma/client';

export async function createDoctor(data: {
name: string;
specialty: string;
email: string;
}) {
return prisma.doctor.create({ data });
}

export async function getDoctor(id: number) {
const doctor = await prisma.doctor.findUnique({ where: { id } });
if (doctor === null) throw new Error('Doctor not found');
return doctor;
}

export async function listDoctorsBySpecialty(specialty: string) {
return prisma.doctor.findMany({
  where: { specialty: { contains: specialty, mode: 'insensitive' } },
  orderBy: { name: 'asc' },
  select: { id: true, name: true, specialty: true, email: true },
});
}

// ON DELETE RESTRICT on appointments.doctor_id: a doctor who still has
// appointments cannot be deleted, so Prisma throws P2003.
export async function deleteDoctor(id: number) {
try {
  return await prisma.doctor.delete({ where: { id } });
} catch (error) {
  if (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === 'P2003'
  ) {
    throw new Error('Cannot delete a doctor who still has appointments.');
  }
  throw error;
}
}
