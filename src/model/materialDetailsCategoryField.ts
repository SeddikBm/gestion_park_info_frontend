import {MaterialDetailsField} from './materialDetailsField';
export const MaterialDetailsCategoryField: Record<string, MaterialDetailsField[]> = {
  'Unité_Centrale': [
    { key: 'Brand', label: 'Marque', placeholder: 'Ex: HP', type: 'text', required: true },
    { key: 'CPU', label: 'Processeur', placeholder: 'Ex: Intel i5', type: 'text', required: true },
    { key: 'RAM', label: 'RAM (Go)', placeholder: 'Ex: 8', type: 'number', required: true },
    { key: 'Disk', label: 'Type de disque', placeholder: 'Ex: SSD', type: 'text', required: true },
    { key: 'DiskCapacity', label: 'Capacité disque (Go)', placeholder: 'Ex: 256', type: 'number' },
    { key: 'OS', label: 'Système d\'exploitation', placeholder: 'Ex: Windows 10', type: 'text' },
    { key: 'NetworkCard', label: 'Carte réseau', placeholder: 'Ex: Gigabit', type: 'text' },
    { key: 'GPU', label: 'Carte graphique', placeholder: 'Ex: NVIDIA GTX 1050', type: 'text' }
  ],
  'Ecran': [
    { key: 'Brand', label: 'Marque', placeholder: 'Ex: LG', type: 'text' },
    { key: 'Size', label: 'Taille (pouces)', placeholder: 'Ex: 24', type: 'number', required: true },
    { key: 'Type', label: 'Type', placeholder: 'Choisissez le type', type: 'select', required: true, options: ['LCD', 'LED'] },
    { key: 'Resolution', label: 'Résolution', placeholder: 'Ex: 1920x1080', type: 'text' }
  ],
  'Vidéo_Projecteur': [
    { key: 'Brand', label: 'Marque', placeholder: 'Ex: Epson', type: 'text',required: true },
    { key: 'Luminosity', label: 'Luminosité (lumens)', placeholder: 'Ex: 3000', type: 'number',required: true },
    { key: 'Resolution', label: 'Résolution', placeholder: 'Ex: 1280x720', type: 'text' },
    { key: 'Ports', label: 'Entrées vidéo', placeholder: 'Ex: HDMI, VGA', type: 'text' }
  ],
  'Onduleur': [
    { key: 'Brand', label: 'Marque', placeholder: 'Ex: APC, Eaton, Schneider Electric', type: 'text', required: true },
    { key: 'Power', label: 'Puissance (VA)', placeholder: 'Ex: 1000', type: 'number', required: true },
    { key: 'Autonomy', label: 'Autonomie (min)', placeholder: 'Ex: 30', type: 'number', required: true },
    { key: 'Sockets', label: 'Nombre de prises', placeholder: 'Ex: 6', type: 'number' }
  ],
  'Scanner': [
    { key: 'Brand', label: 'Marque', placeholder: 'Ex: Canon', type: 'text',required: true},
    { key: 'Type', label: 'Type', placeholder: 'Ex: à plat', type: 'text' ,required: true},
    { key: 'Resolution', label: 'Résolution optique (DPI)', placeholder: 'Ex: 600', type: 'number',required: true },
    { key: 'Connectivity', label: 'Connectivité', placeholder: 'Choisissez', type: 'select', options: ['réseau', 'USB'] }
  ],
  'Imprimante': [
    { key: 'Brand', label: 'Marque', placeholder: 'Ex: HP', type: 'text',required: true },
    { key: 'Type', label: 'Type', placeholder: 'Ex: Laser ou Jet d’encre', type: 'select', options: ['Laser', 'Jet d’encre'], required: true },
    { key: 'Color', label: 'Impression couleur ?', placeholder: 'Choisissez', type: 'select', options: ['Oui', 'Non'], required: true },
    { key: 'Connectivity', label: 'Connectivité', placeholder: 'Choisissez', type: 'select', options: ['réseau', 'USB'],required: true  }
  ],
  'Photocopieuse': [
    { key: 'Brand', label: 'Marque', placeholder: 'Ex: Ricoh', type: 'text' },
    { key: 'Color', label: 'Impression couleur ?', placeholder: 'Choisissez', type: 'select', options: ['Oui', 'Non'], required: true },
    { key: 'Connectivity', label: 'Connectivité', placeholder: 'Choisissez', type: 'select', options: ['réseau', 'USB'],required: true  }
  ],
  'Switch': [
    { key: 'Brand', label: 'Marque', placeholder: 'Ex: Cisco', type: 'text', required: true },
    { key: 'Model', label: 'Modèle', placeholder: 'Ex: SG350', type: 'text' },
    { key: 'Number of Ports', label: 'Nombre de ports', placeholder: 'Ex: 24', type: 'number', required: true },
    { key: 'PoE', label: 'PoE', placeholder: 'PoE supporté ?', type: 'select', options: ['Oui', 'Non'], required: true }
  ],
  'Routeur': [
  { key: 'Brand', label: 'Marque', placeholder: 'Ex: TP-Link', type: 'text', required: true },
  { key: 'Model', label: 'Modèle', placeholder: 'Ex: Archer C7', type: 'text' },
  { key: 'Ports', label: 'Nombre de ports', placeholder: 'Ex: 4', type: 'number' }
],
  'Câble_Réseau': [
    { key: 'Type', label: 'Type de câble', placeholder: 'Ex: Cat5e, Cat6', type: 'text',required: true},
    { key: 'Length', label: 'Longueur (m)', placeholder: 'Ex: 5', type: 'number',required: true }
  ],
  'Souris': [
    { key: 'Brand', label: 'Marque', placeholder: 'Ex: Logitech', type: 'text' },
    { key: 'Type', label: 'Type', placeholder: 'Choisissez', type: 'select', options: ['Filaire', 'Sans fil'] }
  ],
  'Clavier': [
    { key: 'Brand', label: 'Marque', placeholder: 'Ex: Logitech', type: 'text', required: true},
    { key: 'Type', label: 'Type', placeholder: 'Choisissez', type: 'select', options: ['Filaire', 'Sans fil'],required: true }
  ],
  'Clé_Usb': [
    { key: 'Capacity', label: 'Capacité (Go)', placeholder: 'Ex: 64', type: 'number', required: true },
    { key: 'Type', label: 'Type USB', placeholder: 'Ex: USB 3.0', type: 'text' ,required: true }
  ]
};
