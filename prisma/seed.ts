import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create badges
  const badges = await Promise.all([
    prisma.badge.upsert({
      where: { name: 'Carbon Saver' },
      update: {},
      create: {
        name: 'Carbon Saver',
        description: 'Reduce your carbon footprint by 100kg',
        imageUrl: '/badges/carbon-saver.svg',
        criteria: 'Reduce carbon footprint by 100kg',
      },
    }),
    prisma.badge.upsert({
      where: { name: 'Green Traveler' },
      update: {},
      create: {
        name: 'Green Traveler',
        description: 'Log 5 eco-friendly commutes',
        imageUrl: '/badges/green-traveler.svg',
        criteria: 'Log 5 eco-friendly commutes',
      },
    }),
    prisma.badge.upsert({
      where: { name: 'Energy Efficient' },
      update: {},
      create: {
        name: 'Energy Efficient',
        description: 'Reduce energy consumption by 15%',
        imageUrl: '/badges/energy-efficient.svg',
        criteria: 'Reduce energy consumption by 15%',
      },
    }),
    prisma.badge.upsert({
      where: { name: 'Zero Waste Hero' },
      update: {},
      create: {
        name: 'Zero Waste Hero',
        description: 'Achieve zero waste for one month',
        imageUrl: '/badges/zero-waste.svg',
        criteria: 'Achieve zero waste for one month',
      },
    }),
    prisma.badge.upsert({
      where: { name: 'Sustainability Champion' },
      update: {},
      create: {
        name: 'Sustainability Champion',
        description: 'Complete all basic badges',
        imageUrl: '/badges/sustainability-champion.svg',
        criteria: 'Complete all basic badges',
      },
    }),
    prisma.badge.upsert({
      where: { name: 'Carbon Neutral' },
      update: {},
      create: {
        name: 'Carbon Neutral',
        description: 'Offset 100% of your emissions',
        imageUrl: '/badges/carbon-neutral.svg',
        criteria: 'Offset 100% of your emissions',
      },
    }),
  ]);

  // Create offset projects
  const offsetProjects = await Promise.all([
    prisma.offsetProject.upsert({
      where: { id: 'amazon-rainforest' },
      update: {},
      create: {
        id: 'amazon-rainforest',
        name: 'Amazon Rainforest Conservation',
        description: 'Support conservation efforts in the Amazon rainforest to protect biodiversity and sequester carbon.',
        imageUrl: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
        location: 'Brazil',
        pricePerTon: 15,
        totalAvailable: 1200,
        totalPurchased: 450,
        type: 'REFORESTATION',
        verificationStandard: 'Gold Standard',
      },
    }),
    prisma.offsetProject.upsert({
      where: { id: 'wind-farm-india' },
      update: {},
      create: {
        id: 'wind-farm-india',
        name: 'Wind Farm Development',
        description: 'Fund the development of wind farms to replace fossil fuel energy generation.',
        imageUrl: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
        location: 'India',
        pricePerTon: 12,
        totalAvailable: 2500,
        totalPurchased: 1200,
        type: 'RENEWABLE_ENERGY',
        verificationStandard: 'VCS',
      },
    }),
    prisma.offsetProject.upsert({
      where: { id: 'methane-capture-usa' },
      update: {},
      create: {
        id: 'methane-capture-usa',
        name: 'Methane Capture Project',
        description: 'Capture methane emissions from landfills and convert them to energy.',
        imageUrl: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
        location: 'United States',
        pricePerTon: 18,
        totalAvailable: 800,
        totalPurchased: 350,
        type: 'METHANE_CAPTURE',
        verificationStandard: 'American Carbon Registry',
      },
    }),
    prisma.offsetProject.upsert({
      where: { id: 'mangrove-restoration' },
      update: {},
      create: {
        id: 'mangrove-restoration',
        name: 'Mangrove Restoration',
        description: 'Restore mangrove ecosystems to protect coastlines and sequester carbon.',
        imageUrl: 'https://images.unsplash.com/photo-1565479535949-5879e4d3c3a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
        location: 'Indonesia',
        pricePerTon: 20,
        totalAvailable: 600,
        totalPurchased: 150,
        type: 'OCEAN_CONSERVATION',
        verificationStandard: 'Plan Vivo',
      },
    }),
    prisma.offsetProject.upsert({
      where: { id: 'solar-schools-kenya' },
      update: {},
      create: {
        id: 'solar-schools-kenya',
        name: 'Solar Power for Schools',
        description: 'Install solar panels in schools to reduce energy costs and carbon emissions.',
        imageUrl: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
        location: 'Kenya',
        pricePerTon: 14,
        totalAvailable: 1000,
        totalPurchased: 300,
        type: 'RENEWABLE_ENERGY',
        verificationStandard: 'Gold Standard',
      },
    }),
    prisma.offsetProject.upsert({
      where: { id: 'efficient-cookstoves' },
      update: {},
      create: {
        id: 'efficient-cookstoves',
        name: 'Efficient Cookstoves',
        description: 'Distribute efficient cookstoves to reduce deforestation and indoor air pollution.',
        imageUrl: 'https://images.unsplash.com/photo-1563979834-10fe97fce2c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
        location: 'Uganda',
        pricePerTon: 10,
        totalAvailable: 1500,
        totalPurchased: 800,
        type: 'ENERGY_EFFICIENCY',
        verificationStandard: 'VCS',
      },
    }),
  ]);

  console.log('Database seeded successfully!');
  console.log(`Created ${badges.length} badges`);
  console.log(`Created ${offsetProjects.length} offset projects`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
