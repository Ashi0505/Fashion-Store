const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const mockProducts = [
  {
    name: 'Aris Wool Overcoat',
    brand: 'Zara',
    category: 'MENSWEAR',
    subcategory: 'OUTERWEAR',
    price: 1250,
    description: 'A sophisticated wool overcoat tailored for a modern fit.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Navy', 'Camel'],
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuCwZNalhO9vvdtMj3jvlFKUdCPl2gPBAnc1eL4ESCMcwOlwWf3KS70ij8f4bsxd2X5bvpXm3MgsdZKkxII3oLCqxlFVKkUHX0NjbTada7_GaKPCJcq3ZtTP8JjpmBKNAZXuA8CxZr_g9oldJCeN_1hqPACv6XJ2m3nP_WI5kHfOdcT-6TwyMu3uyQyxFsQmUdGIiAfpwlS29FA4FCFmTi3uvGuAwNybwp6M8euG10ywyIfQBPg-KPsbKq0HyP8WpysXOelEx3teIAY'],
    stock: 12,
    featured: true
  },
  {
    name: 'Silk Column Gown',
    brand: 'Saint Laurent',
    category: 'WOMENSWEAR',
    subcategory: 'COUTURE',
    price: 2800,
    description: 'An elegant silk column gown that drapes beautifully over the silhouette.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Ivory', 'Midnight Blue'],
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuCWF99JMNQ56PStuSfBnPmaAz3spS6GNNfx5oeK1I2CBIX9OvZVZlLIjh1tgnyoGjK2k_Tnd1OHDW5VDJgnZqJ9gRUceukSrof7x3vCaXzMhHRgdWQ8PMjW8BVSz_KLj7KOifNqz-bJ5HI29jJIAxxqwAC13qATuZnr9TikM1lgUNkawWv6i1J7ZmULqgYUDEZkLysfTvoWBkkEM42gg3ZYnPyvqy-P_xdJ6u3eU6prZ-GLJMaNYX3IX_PnrqGv6tqTeDG3mb3Vfy0'],
    stock: 5,
    featured: true
  }
];

async function main() {
  console.log(`Start seeding ...`);
  for (const p of mockProducts) {
    const product = await prisma.product.create({
      data: p,
    });
    console.log(`Created product with id: ${product.id}`);
  }
  console.log(`Seeding finished.`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
