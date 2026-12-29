// src/seed.ts
import prisma from './lib/prisma.ts';

const day = 24 * 60 * 60 * 1000;
const at = (daysFromNow: number, hour: number) => {
const d = new Date(Date.now() + daysFromNow * day);
d.setUTCHours(hour, 0, 0, 0);
return d;
};

async function main() {
await prisma.appointment.deleteMany();
await prisma.patient.deleteMany();
await prisma.doctor.deleteMany();

const drPriya = await prisma.doctor.create({
  data: { name: 'Dr. Priya Sharma', specialty: 'Cardiology', email: 'priya.sharma@hospital.io' },
});
const drVikram = await prisma.doctor.create({
  data: { name: 'Dr. Vikram Rao', specialty: 'Neurology', email: 'vikram.rao@hospital.io' },
});

const aditi = await prisma.patient.create({
  data: { name: 'Aditi Mehra', email: 'aditi@example.com', phone: '9876543210', dateOfBirth: new Date('1990-04-12') },
});
const rahul = await prisma.patient.create({
  data: { name: 'Rahul Singh', email: 'rahul@example.com' },
});

await prisma.appointment.create({
  data: { appointmentDate: at(7, 10), notes: 'Annual cardiac checkup', patientId: aditi.id, doctorId: drPriya.id },
});
await prisma.appointment.create({
  data: { appointmentDate: at(8, 14), patientId: rahul.id, doctorId: drVikram.id },
});

console.log('Seed complete:');
console.log(' Doctors:', await prisma.doctor.count());
console.log(' Patients:', await prisma.patient.count());
console.log(' Appointments:', await prisma.appointment.count());
}

main()
.catch(console.error)
.finally(() => prisma.$disconnect());
