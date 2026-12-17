import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const data = [
  {
    titre: 'Développeur React',
    entreprise: 'Atlas Digital',
    ville: 'Rabat',
    domaine: 'Développement web',
    duree: '3 mois',
    description: "Participation au développement d'interfaces web modernes avec React et intégration d'API REST.",
  },
  {
    titre: 'Développeur Backend',
    entreprise: 'TechnoPlus',
    ville: 'Casablanca',
    domaine: 'Backend',
    duree: '4 mois',
    description: "Conception de services backend, création d'API et manipulation de bases de données.",
  },
  {
    titre: 'Data Analyst Junior',
    entreprise: 'DataMaroc',
    ville: 'Rabat',
    domaine: 'Data / IA',
    duree: '2 mois',
    description: "Préparation, exploration et visualisation de données pour accompagner les équipes métier.",
  },
  {
    titre: 'Développeur Full Stack',
    entreprise: 'WebSolutions',
    ville: 'Marrakech',
    domaine: 'Développement web',
    duree: '3 mois',
    description: "Développement de fonctionnalités frontend et backend dans une équipe agile.",
  },
  {
    titre: 'Assistant cybersécurité',
    entreprise: 'SecureNet',
    ville: 'Tanger',
    domaine: 'Cybersécurité',
    duree: '3 mois',
    description: "Découverte des bonnes pratiques de sécurité applicative et participation aux audits internes.",
  },
];

async function main() {
  const count = await prisma.stage.count();

  if (count === 0) {
    await prisma.stage.createMany({ data });
    console.log('5 offres de démonstration ajoutées.');
  } else {
    console.log('La base contient déjà des offres. Aucun ajout effectué.');
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
