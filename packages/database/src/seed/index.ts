import { parseArgs } from 'node:util';

import { prisma } from '../index.js';
import seedDev from './development.js';
import seedStaging from './staging.js';
import seedProd from './production.js';

const options: { environment: { type: 'string' } } = {
  environment: { type: 'string' },
};

async function main() {
  const {
    values: { environment },
  } = parseArgs({ options });
  switch (environment) {
    case 'production':
      /** data for your production */
      await seedProd();
      break;
    case 'staging':
      /** data for your staging */
      await seedStaging();
      break;
    case 'development':
      /** data for your development */
      await seedDev();
      break;
    default:
      await seedDev();
      break;
  }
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
