import { Home, Wrench, Droplets, Construction, ShieldCheck, Clock, Award, Hammer } from "lucide-react";

export const COMPANY_INFO = {
  name: "OUMBE Plomb SARL",
  tagline: "Entreprise de plomberie et travaux publics à Yaoundé",
  phone: "+237 697 99 14 92",
  email: "contact@oumbeplomb.cm",
  address: "Yaoundé, Cameroun",
  hours: {
    weekdays: "Lundi – Samedi : 08h00 – 18h00",
    sunday: "Dimanche : ouverture selon intervention"
  }
};

export const SERVICES = [
  {
    id: 'installation',
    title: 'Installation de plomberie',
    description: 'Installation complète des réseaux de plomberie pour maisons, bureaux, immeubles et chantiers.',
    icon: Droplets,
  },
  {
    id: 'depannage',
    title: 'Dépannage plomberie',
    description: 'Fuite d’eau, canalisation bouchée, problème de pression ou panne sanitaire : intervention rapide.',
    icon: Wrench,
  },
  {
    id: 'sanitaire',
    title: 'Installation sanitaire',
    description: 'Pose de lavabos, WC, douches, chauffe-eau, robinets et équipements sanitaires modernes.',
    icon: Home,
  },
  {
    id: 'hydraulique',
    title: 'Réseaux hydrauliques',
    description: 'Conception et mise en place de réseaux d’alimentation en eau et d’évacuation.',
    icon: Droplets,
  },
  {
    id: 'tp',
    title: 'Travaux publics',
    description: 'Participation aux projets de construction et travaux techniques liés au bâtiment et aux infrastructures.',
    icon: Construction,
  },
  {
    id: 'maintenance',
    title: 'Maintenance et entretien',
    description: 'Contrôle, réparation et entretien des installations afin d’assurer leur bon fonctionnement.',
    icon: Clock,
  }
];

export const WHY_CHOOSE_US = [
  {
    title: 'Expertise terrain',
    description: 'Une équipe compétente avec une bonne maîtrise des installations et travaux techniques.',
    icon: Award
  },
  {
    title: 'Intervention rapide',
    description: 'Nous répondons rapidement aux demandes de dépannage et d’installation.',
    icon: Clock
  },
  {
    title: 'Travail de qualité',
    description: 'Attention particulière aux finitions et à la durabilité des travaux.',
    icon: ShieldCheck
  },
  {
    title: 'Professionnalisme',
    description: 'Respect des délais, écoute client et suivi rigoureux des travaux.',
    icon: Hammer
  }
];

export const TESTIMONIALS = [
  {
    author: 'Client résidentiel',
    content: 'Travail propre et rapide. L’installation de notre plomberie a été réalisée avec sérieux.',
    rating: 5
  },
  {
    author: 'Responsable chantier',
    content: 'Entreprise professionnelle avec une équipe réactive et efficace sur le terrain.',
    rating: 5
  },
  {
    author: 'Particulier',
    content: 'Très bon service de dépannage. Intervention rapide et problème résolu.',
    rating: 5
  }
];
