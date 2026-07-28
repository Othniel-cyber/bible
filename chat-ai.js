const CHAT_RESPONSES = [
  {
    keywords: ['qui est jesus', 'jesus', 'jésus', 'fils de dieu', 'christ', 'messie'],
    text: 'Jésus est le Fils de Dieu, envoyé par le Père pour sauver l\'humanité. Il est à la fois pleinement Dieu et pleinement homme. Il a vécu sans péché, a enseigné la volonté de Dieu, a guéri les malades, et a donné sa vie sur la croix pour payer le prix de nos péchés. Le troisième jour, il est ressuscité des morts, montrant sa victoire sur le péché et la mort. Il est le chemin, la vérité et la vie.',
    refs: [
      { ref: 'Jean 1:1-14', text: 'Au commencement était la Parole, et la Parole était avec Dieu, et la Parole était Dieu... Et la Parole est devenue chair.' },
      { ref: 'Jean 3:16', text: 'Car Dieu a tant aimé le monde qu\'il a donné son Fils unique, afin que quiconque croit en lui ne périsse pas, mais qu\'il ait la vie éternelle.' },
      { ref: 'Romains 5:8', text: 'Mais Dieu prouve son amour envers nous, en ce que, lorsque nous étions encore des pécheurs, Christ est mort pour nous.' }
    ]
  },
  {
    keywords: ['mort de jesus', 'quand est mort', 'crucifié', 'crucifixion', 'calvaire', 'mort de jésus', 'cloué'],
    text: 'Jésus est mort sur la croix un vendredi, lors de la fête de la Pâque juive, probablement entre l\'an 30 et 33 après J.-C. Il a été crucifié sous le gouverneur romain Ponce Pilate, à Jérusalem, au lieu appelé Golgotha (le Crâne). Il est mort vers la neuvième heure (3 heures de l\'après-midi). Le dimanche suivant, le troisième jour, il est ressuscité, accomplissant les Écritures.',
    refs: [
      { ref: 'Matthieu 27:45-50', text: 'Depuis la sixième heure jusqu\'à la neuvième heure, il y eut des ténèbres sur toute la terre... Jésus cria d\'une voix forte et rendit l\'esprit.' },
      { ref: 'Jean 19:17-18', text: 'Jésus, portant sa croix, arriva au lieu du Crâne, qui se dit en hébreu Golgotha. C\'est là qu\'ils le crucifièrent.' },
      { ref: '1 Corinthiens 15:3-4', text: 'Christ est mort pour nos péchés, selon les Écritures ; il a été enseveli, et il est ressuscité le troisième jour.' }
    ]
  },
  {
    keywords: ['résurrection', 'ressuscité', 'ressuscite', 'troisieme jour', 'troisième jour', 'victoire sur la mort', 'ressuscité'],
    text: 'La résurrection de Jésus est le fondement de la foi chrétienne. Le dimanche suivant sa crucifixion, les femmes sont venues au tombeau et l\'ont trouvé vide. Un ange leur a dit : « Il n\'est pas ici, il est ressuscité ! » Jésus est apparu à Marie, aux disciples, et à plus de 500 personnes. Sa résurrection prouve qu\'il est le Fils de Dieu et garantit la vie éternelle à ceux qui croient en lui.',
    refs: [
      { ref: 'Matthieu 28:5-6', text: 'L\'ange répondit : Vous, ne craignez pas ; je sais que vous cherchez Jésus qui a été crucifié. Il n\'est pas ici ; il est ressuscité.' },
      { ref: '1 Corinthiens 15:20', text: 'Mais maintenant, Christ est ressuscité des morts, il est les prémices de ceux qui sont morts.' }
    ]
  },
  {
    keywords: ['grace', 'grâce', 'don de dieu', 'salut gratuit', 'faveur de dieu'],
    text: 'La grâce est un don immérité de Dieu. C\'est sa faveur gratuite envers nous, même si nous ne la méritons pas. Nous sommes sauvés par la grâce, par le moyen de la foi en Jésus-Christ, et non par nos propres œuvres ou efforts. La grâce nous libère de la condamnation et nous donne la vie éternelle. C\'est l\'amour de Dieu offert sans condition.',
    refs: [
      { ref: 'Éphésiens 2:8-9', text: 'Car c\'est par la grâce que vous êtes sauvés, par le moyen de la foi. Cela ne vient pas de vous, c\'est le don de Dieu.' },
      { ref: 'Romains 6:14', text: 'Car le péché n\'aura point de pouvoir sur vous, puisque vous êtes sous la grâce, et non sous la loi.' }
    ]
  },
  {
    keywords: ['foi', 'confiance', 'croire en dieu', 'croyance', 'avoir la foi'],
    text: 'La foi est une confiance totale en Dieu et en ses promesses. C\'est la certitude des choses qu\'on espère, une conviction des réalités qu\'on ne voit pas. Sans la foi, il est impossible de plaire à Dieu. La foi en Jésus-Christ est le moyen par lequel nous recevons le salut et la vie éternelle. Elle se manifeste par la confiance dans les promesses de Dieu et l\'obéissance à sa Parole.',
    refs: [
      { ref: 'Hébreux 11:1', text: 'Or la foi est une ferme assurance des choses qu\'on espère, une démonstration de celles qu\'on ne voit pas.' },
      { ref: 'Hébreux 11:6', text: 'Or sans la foi, il est impossible de lui être agréable.' }
    ]
  },
  {
    keywords: ['amour de dieu', 'l\'amour', 'dieu est amour', 'aimer', 'charité'],
    text: 'L\'amour selon la Bible n\'est pas un simple sentiment, mais un engagement actif envers le bien de l\'autre. Dieu est amour. Le plus grand commandement est d\'aimer Dieu de tout notre cœur et d\'aimer notre prochain comme nous-mêmes. L\'amour véritable se manifeste par le sacrifice et le service. Dieu nous a aimés le premier en envoyant son Fils.',
    refs: [
      { ref: '1 Corinthiens 13:4-7', text: 'L\'amour est patient, il est plein de bonté ; l\'amour n\'est pas envieux ; il ne se vante pas.' },
      { ref: '1 Jean 4:8', text: 'Celui qui n\'aime pas n\'a pas connu Dieu, car Dieu est amour.' },
      { ref: 'Jean 15:13', text: 'Il n\'y a pas de plus grand amour que de donner sa vie pour ses amis.' }
    ]
  },
  {
    keywords: ['creation', 'création', 'créé le monde', 'dieu a créé', 'genese', 'genèse', 'origine du monde'],
    text: 'C\'est Dieu qui a créé le monde. Le livre de la Genèse nous dit qu\'au commencement, Dieu créa le ciel et la terre en six jours. Il a tout fait avec sagesse et puissance. Il a créé l\'homme et la femme à son image. La création montre sa gloire et sa nature invisible. Tout ce qui existe a été créé par lui et pour lui.',
    refs: [
      { ref: 'Genèse 1:1', text: 'Au commencement, Dieu a créé le ciel et la terre.' },
      { ref: 'Psaume 19:1', text: 'Les cieux racontent la gloire de Dieu, et l\'étendue manifeste l\'œuvre de ses mains.' },
      { ref: 'Colossiens 1:16', text: 'Car en lui ont été créées toutes les choses qui sont dans les cieux et sur la terre.' }
    ]
  },
  {
    keywords: ['saint-esprit', 'saint esprit', 'esprit saint', 'esprit de dieu', 'consolateur', 'esprit de vérité'],
    text: 'Le Saint-Esprit est la troisième personne de la Trinité, pleinement Dieu avec le Père et le Fils. Jésus l\'a promis comme Consolateur et Esprit de vérité. Il habite dans chaque croyant, le guide, l\'enseigne, le console, et le rend capable de vivre pour Dieu. Il produit en nous son fruit : l\'amour, la joie, la paix, la patience, la bonté, la fidélité, la douceur et la maîtrise de soi.',
    refs: [
      { ref: 'Jean 14:16-17', text: 'Je prierai le Père, et il vous donnera un autre consolateur, afin qu\'il demeure éternellement avec vous, l\'Esprit de vérité.' },
      { ref: 'Galates 5:22-23', text: 'Mais le fruit de l\'Esprit, c\'est l\'amour, la joie, la paix, la patience, la bonté, la bénignité, la fidélité, la douceur, la tempérance.' }
    ]
  },
  {
    keywords: ['prière', 'prier', 'comment prier', 'notre père', 'oraison'],
    text: 'La prière est la communication avec Dieu. Jésus a enseigné à ses disciples à prier en disant : « Notre Père qui es dans les cieux... » Il a aussi enseigné que nous pouvons tout demander à Dieu avec foi. La prière n\'est pas une formule magique, mais une relation personnelle avec Dieu. Il nous écoute parce qu\'il nous aime. Priez sans cesse, en toutes circonstances.',
    refs: [
      { ref: 'Matthieu 6:9-13', text: 'Notre Père qui es dans les cieux, que ton nom soit sanctifié ; que ton règne vienne ; que ta volonté soit faite sur la terre comme au ciel.' },
      { ref: 'Philippiens 4:6', text: 'Ne vous inquiétez de rien, mais en toutes choses faites connaître vos besoins à Dieu par des prières et des supplications, avec des actions de grâces.' }
    ]
  },
  {
    keywords: ['péché', 'pèché', 'pêché', 'peche', 'faute', 'transgression', 'offense'],
    text: 'Le péché est la désobéissance à Dieu, le fait de manquer la cible de sa volonté. Tous les hommes ont péché et sont privés de la gloire de Dieu. Mais la bonne nouvelle est que Jésus-Christ est mort pour nos péchés et nous offre le pardon gratuitement par la grâce. Si nous confessons nos péchés, Dieu est fidèle pour nous les pardonner.',
    refs: [
      { ref: 'Romains 3:23', text: 'Car tous ont péché et sont privés de la gloire de Dieu.' },
      { ref: '1 Jean 1:9', text: 'Si nous confessons nos péchés, il est fidèle et juste pour nous les pardonner.' }
    ]
  },
  {
    keywords: ['repentir', 'repentance', 'se repentir', 'changer', 'conversion'],
    text: 'La repentance est un changement de cœur et d\'attitude envers Dieu et le péché. C\'est reconnaître son péché, le regretter sincèrement, et décider de se tourner vers Dieu pour vivre selon sa volonté. Jean-Baptiste, Jésus et les apôtres ont tous proclamé : « Repentez-vous et croyez à l\'Évangile ! »',
    refs: [
      { ref: 'Actes 3:19', text: 'Repentez-vous donc et convertissez-vous, pour que vos péchés soient effacés.' },
      { ref: 'Matthieu 4:17', text: 'Dès ce moment, Jésus commença à prêcher et à dire : Repentez-vous, car le royaume des cieux est proche.' }
    ]
  },
  {
    keywords: ['baptême', 'bapteme', 'baptisé', 'baptiser', 'baptiste'],
    text: 'Le baptême est l\'immersion dans l\'eau qui symbolise la mort et la résurrection de Jésus-Christ. C\'est un acte d\'obéissance et de foi publique. En étant baptisé, on s\'identifie à la mort de Christ et à sa résurrection. Le baptême n\'est pas ce qui sauve, mais c\'est le témoignage extérieur d\'une foi intérieure en Jésus.',
    refs: [
      { ref: 'Romains 6:3-4', text: 'Nous tous qui avons été baptisés en Jésus-Christ, c\'est en sa mort que nous avons été baptisés. Nous avons donc été ensevelis avec lui par le baptême en sa mort.' },
      { ref: 'Matthieu 28:19', text: 'Allez, faites de toutes les nations des disciples, les baptisant au nom du Père, du Fils et du Saint-Esprit.' }
    ]
  },
  {
    keywords: ['ciel', 'paradis', 'vie éternelle', 'ciel', 'royaume de dieu', 'vie après la mort'],
    text: 'Le ciel est le lieu de la présence de Dieu, où il n\'y aura plus ni mort, ni pleurs, ni douleur. Jésus est allé nous préparer une place. La vie éternelle n\'est pas seulement une vie qui dure pour toujours, mais une vie de qualité, une relation intime avec Dieu qui commence dès maintenant et continue pour l\'éternité pour ceux qui croient en Jésus.',
    refs: [
      { ref: 'Jean 14:2-3', text: 'Dans la maison de mon Père, il y a plusieurs demeures. Je vais vous préparer une place. Je reviendrai et je vous prendrai avec moi.' },
      { ref: 'Apocalypse 21:4', text: 'Il essuiera toute larme de leurs yeux, et la mort ne sera plus.' }
    ]
  },
  {
    keywords: ['enfer', 'enfer', 'géhenne', 'damnation', 'jugement dernier', 'feu éternel'],
    text: 'L\'enfer est la séparation éternelle d\'avec Dieu. Dieu ne désire la perte de personne, mais il respecte le choix de chacun. Jésus parle de l\'enfer comme d\'un lieu de ténèbres et de souffrance. La bonne nouvelle est que Dieu nous a donné un moyen d\'être sauvés : Jésus-Christ. Celui qui croit en lui n\'est pas condamné.',
    refs: [
      { ref: 'Jean 3:18', text: 'Celui qui croit en lui n\'est point condamné, mais celui qui ne croit pas est déjà condamné.' },
      { ref: '2 Pierre 3:9', text: 'Le Seigneur ne veut pas qu\'aucun périsse, mais que tous arrivent à la repentance.' }
    ]
  },
  {
    keywords: ['diable', 'satan', 'démon', 'démons', 'malin', 'tentateur'],
    text: 'Satan (l\'adversaire) est un ange déchu qui s\'est rebellé contre Dieu. Il tente les humains, accuse les croyants, et cherche à détruire l\'œuvre de Dieu. Mais Jésus a vaincu Satan par sa mort et sa résurrection. Les croyants ont autorité en Christ sur les démons. Le diable n\'est pas l\'égal de Dieu, il est une créature vaincue.',
    refs: [
      { ref: 'Jacques 4:7', text: 'Soumettez-vous donc à Dieu ; résistez au diable, et il fuira loin de vous.' },
      { ref: '1 Pierre 5:8', text: 'Soyez sobres, veillez. Votre adversaire, le diable, rôde comme un lion rugissant, cherchant qui il dévorera.' }
    ]
  },
  {
    keywords: ['moise', 'moïse', 'loi de moise', 'decalogue', 'décalogue', '10 commandements', 'dix commandements'],
    text: 'Moïse est le grand prophète par qui Dieu a donné la Loi à Israël au mont Sinaï. Dieu a écrit les Dix Commandements sur des tables de pierre. La Loi montre la sainteté de Dieu et notre besoin de grâce. Moïse a conduit Israël hors d\'Égypte et a écrit les cinq premiers livres de la Bible (le Pentateuque).',
    refs: [
      { ref: 'Exode 20:1-17', text: 'Dieu prononça toutes ces paroles : Je suis l\'Éternel, ton Dieu, qui t\'ai fait sortir du pays d\'Égypte...' },
      { ref: 'Deutéronome 5:1', text: 'Moïse convoqua tout Israël et leur dit : Écoute, Israël, les lois et les ordonnances que je vous fais entendre aujourd\'hui.' }
    ]
  },
  {
    keywords: ['royaume de dieu', 'royaume des cieux', 'règne de dieu', 'royaume'],
    text: 'Le royaume de Dieu est le règne actif de Dieu sur la terre et dans les cœurs. Jésus a proclamé : « Le royaume de Dieu est proche. » Il est déjà présent là où Dieu règne dans les cœurs des croyants, mais il sera pleinement établi au retour de Jésus. Entrer dans le royaume demande une nouvelle naissance par l\'Esprit.',
    refs: [
      { ref: 'Marc 1:15', text: 'Le temps est accompli, et le royaume de Dieu est proche. Repentez-vous et croyez à l\'Évangile.' },
      { ref: 'Jean 3:3', text: 'Jésus répondit : En vérité, si un homme ne naît de nouveau, il ne peut voir le royaume de Dieu.' }
    ]
  },
  {
    keywords: ['abraham', 'pere des croyants', 'père des croyants', 'alliance', 'circoncision'],
    text: 'Abraham est le père de la foi. Dieu lui a promis une descendance nombreuse, une terre, et qu\'en lui toutes les nations seraient bénies. Abraham a cru Dieu, et cela lui a été compté comme justice. Il est l\'exemple de la foi qui justifie. Par Jésus, nous sommes enfants d\'Abraham spirituellement.',
    refs: [
      { ref: 'Genèse 15:6', text: 'Abraham crut à l\'Éternel, et cela lui fut imputé à justice.' },
      { ref: 'Romains 4:3', text: 'Car que dit l\'Écriture ? Abraham crut à Dieu, et cela lui fut imputé à justice.' }
    ]
  },
  {
    keywords: ['david', 'roi david', 'psaume', 'psaumes', 'berger'],
    text: 'David était le berger devenu roi d\'Israël, un homme selon le cœur de Dieu. Il a écrit de nombreux psaumes. Dieu lui a promis que son trône serait établi pour toujours, ce qui s\'est accompli en Jésus-Christ, le Fils de David. Malgré ses fautes, David s\'est toujours repenti et a cherché Dieu de tout son cœur.',
    refs: [
      { ref: 'Psaume 23:1', text: 'L\'Éternel est mon berger ; je ne manquerai de rien.' },
      { ref: 'Actes 13:22', text: 'J\'ai trouvé David, fils d\'Isaï, un homme selon mon cœur, qui accomplira toutes mes volontés.' }
    ]
  },
  {
    keywords: ['jean-baptiste', 'jean baptiste', 'precurseur', 'précurseur', 'voix qui crie'],
    text: 'Jean-Baptiste était le prophète envoyé pour préparer le chemin du Seigneur. Il prêchait la repentance et baptisait dans le Jourdain. Il a préparé le peuple à recevoir le Messie. Il a baptisé Jésus et l\'a désigné comme l\'Agneau de Dieu. Il était rempli du Saint-Esprit dès sa naissance.',
    refs: [
      { ref: 'Matthieu 3:1-3', text: 'En ce temps-là parut Jean-Baptiste, prêchant dans le désert de Judée : Repentez-vous, car le royaume des cieux est proche.' },
      { ref: 'Jean 1:29', text: 'Voici l\'Agneau de Dieu, qui ôte le péché du monde.' }
    ]
  },
  {
    keywords: ['paul', 'apotre paul', 'apôtre paul', 'saul', 'saul de tarse', 'epitres', 'épîtres'],
    text: 'Paul était un pharisien zélé qui persécutait les chrétiens. Sur le chemin de Damas, Jésus lui est apparu et il a été radicalement transformé. Il est devenu l\'apôtre des païens et a écrit la plupart des épîtres du Nouveau Testament (Romains, Corinthiens, Éphésiens, etc.). Il a enseigné la justification par la foi, non par les œuvres.',
    refs: [
      { ref: 'Actes 9:3-6', text: 'Tout à coup, une lumière du ciel resplendit autour de lui. Il tomba par terre et entendit une voix : Saul, pourquoi me persécutes-tu ?' },
      { ref: 'Galates 2:20', text: 'Je suis crucifié avec Christ ; ce n\'est plus moi qui vis, c\'est Christ qui vit en moi.' }
    ]
  },
  {
    keywords: ['pierre', 'simon pierre', 'apotre pierre', 'apôtre pierre', 'rocher', 'chef des apotres'],
    text: 'Pierre était un pêcheur de Galilée que Jésus a appelé à devenir pêcheur d\'hommes. Il a confessé que Jésus est le Christ, le Fils du Dieu vivant. Malgré son reniement, Jésus l\'a restauré après la résurrection. Il est devenu un pilier de l\'Église primitive et a prêché le jour de la Pentecôte.',
    refs: [
      { ref: 'Matthieu 16:16-18', text: 'Tu es le Christ, le Fils du Dieu vivant. Et moi, je te dis que tu es Pierre, et sur ce rocher je bâtirai mon Église.' },
      { ref: 'Jean 21:15-17', text: 'Pierre, m\'aimes-tu ? ... Pais mes brebis.' }
    ]
  },
  {
    keywords: ['église', 'eglise', 'eglise', 'corps de christ', 'assemblée', 'assemblée'],
    text: 'L\'Église est l\'assemblée de tous ceux qui croient en Jésus-Christ, formant son corps spirituel sur terre. Jésus en est la tête. L\'Église n\'est pas un bâtiment mais le peuple de Dieu. Elle a pour mission de faire des disciples, de baptiser et d\'enseigner. Tous les croyants sont prêtres et membres du corps de Christ.',
    refs: [
      { ref: 'Éphésiens 1:22-23', text: 'Il a tout mis sous ses pieds, et il a donné Jésus-Christ pour chef suprême de l\'Église, qui est son corps.' },
      { ref: 'Matthieu 16:18', text: 'Sur ce rocher je bâtirai mon Église, et les portes du séjour des morts ne prévaudront pas contre elle.' }
    ]
  },
  {
    keywords: ['retour de jesus', 'seconde venue', 'parousie', 'derniers jours', 'fin des temps', 'apocalypse', 'jesus revient'],
    text: 'Jésus reviendra un jour, comme il l\'a promis. Il viendra dans la gloire pour juger les vivants et les morts et pour établir son royaume éternel. Personne ne connaît le jour ni l\'heure, pas même les anges. Nous devons veiller et être prêts. C\'est notre bienheureuse espérance.',
    refs: [
      { ref: 'Actes 1:11', text: 'Ce Jésus, qui a été enlevé du milieu de vous au ciel, en viendra de la même manière que vous l\'avez vu aller au ciel.' },
      { ref: '1 Thessaloniciens 4:16-17', text: 'Le Seigneur lui-même descendra du ciel avec un cri de commandement, et les morts en Christ ressusciteront en premier lieu.' }
    ]
  },
  {
    keywords: ['noé', 'noe', 'déluge', 'diluge', 'arche', 'arche de noe'],
    text: 'Noé était un homme juste qui trouva grâce aux yeux de Dieu. Dieu lui ordonna de construire une arche pour sauver sa famille et les animaux du déluge. Noé obéit fidèlement. Le déluge fut un jugement sur la méchanceté des hommes, mais l\'arche fut un moyen de salut. L\'arc-en-ciel est le signe de l\'alliance de Dieu.',
    refs: [
      { ref: 'Genèse 6:8-9', text: 'Mais Noé trouva grâce aux yeux de l\'Éternel. Noé était un homme juste, intègre parmi les hommes de son temps.' },
      { ref: 'Genèse 9:13', text: 'J\'ai placé mon arc dans la nuée, et il servira de signe d\'alliance entre moi et la terre.' }
    ]
  },
  {
    keywords: ['pâque', 'paque', 'agneau de dieu', 'sortie d\'egypte', 'delivrance', 'délivrance'],
    text: 'La Pâque est la fête juive qui commémore la délivrance d\'Israël de l\'esclavage en Égypte. Le sang de l\'agneau sur les portes des Israélites les a protégés du jugement. Jésus est notre Agneau de Pâque, son sang nous délivre de l\'esclavage du péché. La communion (la Cène) est le repas de la nouvelle alliance.',
    refs: [
      { ref: 'Exode 12:13', text: 'Le sang vous servira de signe sur les maisons où vous êtes. Je verrai le sang et je passerai par-dessus vous.' },
      { ref: '1 Corinthiens 5:7', text: 'Christ, notre agneau pascal, a été immolé.' }
    ]
  },
  {
    keywords: ['cène', 'cene', 'communion', 'dernier repas', 'sainte cene', 'pain et vin'],
    text: 'La Cène (ou communion) a été instituée par Jésus lors du dernier repas avec ses disciples, la nuit avant sa mort. Il a pris le pain, l\'a rompu comme symbole de son corps donné pour nous. Il a pris la coupe de vin comme symbole de son sang versé pour le pardon des péchés. C\'est un mémorial de son sacrifice jusqu\'à son retour.',
    refs: [
      { ref: 'Luc 22:19-20', text: 'Ceci est mon corps, qui est donné pour vous ; faites ceci en mémoire de moi. Cette coupe est la nouvelle alliance en mon sang.' },
      { ref: '1 Corinthiens 11:26', text: 'Car toutes les fois que vous mangez ce pain et que vous buvez cette coupe, vous annoncez la mort du Seigneur jusqu\'à ce qu\'il vienne.' }
    ]
  },
  {
    keywords: ['guérison', 'guerison', 'guérir', 'gueri', 'miracle', 'miracles', 'signes'],
    text: 'Jésus a guéri les malades, rendu la vue aux aveugles, fait marcher les paralytiques, chassé les démons et même ressuscité des morts. Ces miracles montraient sa puissance divine et sa compassion. Il a donné à ses disciples le pouvoir de guérir au nom de Jésus. La guérison est un signe du royaume de Dieu.',
    refs: [
      { ref: 'Matthieu 4:23', text: 'Jésus parcourait toute la Galilée, guérissant toute maladie et toute infirmité parmi le peuple.' },
      { ref: 'Jacques 5:14-15', text: 'Que quelqu\'un parmi vous est-il malade ? Qu\'il appelle les anciens de l\'Église, et que l\'on prie pour lui.' }
    ]
  },
  {
    keywords: ['parabole', 'paraboles', 'histoire', 'enseignement de jesus', 'exemple'],
    text: 'Jésus enseignait souvent en paraboles, des histoires simples tirées de la vie quotidienne pour expliquer des vérités spirituelles. Par exemple, la parabole du bon Samaritain enseigne l\'amour du prochain, celle du fils prodigue parle du pardon de Dieu, celle du semeur explique comment la Parole de Dieu est reçue dans les cœurs.',
    refs: [
      { ref: 'Matthieu 13:3', text: 'Il leur parla en paraboles sur beaucoup de choses. Voici, un semeur sortit pour semer.' },
      { ref: 'Luc 15:11-32', text: 'Un homme avait deux fils. Le plus jeune dit à son père : Mon père, donne-moi la part de bien qui me revient.' }
    ]
  },
  {
    keywords: ['nouveau testament', 'nouvelle alliance', 'nouvelle naissance', 'nouveau-né', 'nouveau né'],
    text: 'La nouvelle alliance promise par Dieu à travers le prophète Jérémie a été établie par Jésus-Christ. Elle remplace l\'ancienne alliance basée sur la Loi de Moïse. Sous la nouvelle alliance, Dieu écrit sa Loi dans nos cœurs par l\'Esprit. Nous avons un accès direct à Dieu par Jésus, notre grand prêtre. Le pardon des péchés est complet et gratuit.',
    refs: [
      { ref: 'Jérémie 31:31-33', text: 'Je ferai une nouvelle alliance avec la maison d\'Israël et la maison de Juda. Je mettrai ma loi au-dedans d\'eux.' },
      { ref: 'Hébreux 8:6', text: 'Jésus est le médiateur d\'une alliance plus excellente, fondée sur de meilleures promesses.' }
    ]
  },
  {
    keywords: ['ange', 'anges', 'angel', 'archange', 'gabriel', 'michel'],
    text: 'Les anges sont des êtres spirituels créés par Dieu pour le servir et accomplir sa volonté. Ils protègent les croyants, transmettent des messages de Dieu, et louent Dieu continuellement. L\'ange Gabriel a annoncé la naissance de Jésus à Marie. Michel est un archange. Les anges se réjouissent quand un pécheur se repent.',
    refs: [
      { ref: 'Psaume 91:11', text: 'Il ordonnera à ses anges de te garder dans toutes tes voies.' },
      { ref: 'Luc 2:10-11', text: 'Je vous annonce une bonne nouvelle qui sera une grande joie pour tout le peuple : il vous est né un Sauveur.' }
    ]
  },
  {
    keywords: ['adoration', 'louange', 'glorifier', 'célébrer', 'celebrer', 'chantez', 'chant'],
    text: 'L\'adoration est la reconnaissance de la valeur suprême de Dieu. Elle s\'exprime par la louange, la prière, le chant et une vie d\'obéissance. Dieu cherche des adorateurs qui l\'adorent en esprit et en vérité. La louange n\'est pas réservée au culte du dimanche, c\'est une attitude du cœur en tout temps.',
    refs: [
      { ref: 'Jean 4:23-24', text: 'Dieu est Esprit, et il faut que ceux qui l\'adorent l\'adorent en esprit et en vérité.' },
      { ref: 'Psaume 150:6', text: 'Que tout ce qui respire loue l\'Éternel ! Louez l\'Éternel !' }
    ]
  },
  {
    keywords: ['souffrance', 'epreuve', 'douleur', 'tribulation', 'persecution', 'persécution', 'malheur'],
    text: 'La souffrance fait partie de la vie dans un monde marqué par le péché. Mais Dieu peut transformer la souffrance pour notre bien. Les épreuves produisent la patience, la persévérance et l\'espérance. Dieu est proche de ceux qui ont le cœur brisé. Il ne nous abandonne jamais, même dans les moments les plus sombres.',
    refs: [
      { ref: 'Romains 5:3-5', text: 'Nous nous glorifions même des afflictions, sachant que l\'affliction produit la patience, la patience la vertu éprouvée, et la vertu éprouvée l\'espérance.' },
      { ref: 'Psaume 34:18', text: 'L\'Éternel est près de ceux qui ont le cœur brisé, et il sauve ceux qui ont l\'esprit abattu.' }
    ]
  },
  {
    keywords: ['prophétie', 'prophetie', 'prophète', 'prophete', 'annonce', 'prédire', 'predire', 'prophétique'],
    text: 'Les prophètes étaient des messagers de Dieu qui transmettaient sa parole au peuple. Ils annonçaient des événements futurs, mais aussi rappelaient l\'alliance et appelaient à la repentance. De nombreuses prophéties de l\'Ancien Testament se sont accomplies en Jésus-Christ (sa naissance, sa mort, sa résurrection). Dieu parle encore aujourd\'hui.',
    refs: [
      { ref: 'Ésaïe 53:5', text: 'Il était blessé pour nos péchés, brisé pour nos iniquités. Le châtiment qui nous donne la paix est tombé sur lui.' },
      { ref: '2 Pierre 1:21', text: 'Ce n\'est pas par une volonté d\'homme qu\'une prophétie a jamais été apportée, mais c\'est poussés par le Saint-Esprit que des hommes ont parlé de la part de Dieu.' }
    ]
  }
];

function escapeHtml(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

function findBestResponse(input) {
  const q = input.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  let best = null;
  let bestScore = 0;
  for (const entry of CHAT_RESPONSES) {
    let score = 0;
    for (const kw of entry.keywords) {
      const normalized = kw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      if (q.includes(normalized)) {
        score++;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }
  if (bestScore === 0) {
    const words = q.split(/\s+/).filter(w => w.length > 3);
    for (const entry of CHAT_RESPONSES) {
      for (const kw of entry.keywords) {
        const normalized = kw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        const kwWords = normalized.split(/\s+/);
        for (const w of words) {
          for (const kwW of kwWords) {
            if (kwW.length > 3 && (w.includes(kwW) || kwW.includes(w))) {
              score = 1;
              if (score > bestScore) {
                bestScore = score;
                best = entry;
              }
              break;
            }
          }
        }
      }
    }
  }
  return best;
}

function searchBibleData(query) {
  const allBooks = typeof ALL_BOOKS !== 'undefined' ? ALL_BOOKS : [];
  if (allBooks.length === 0) return null;
  const words = query.toLowerCase().split(/\s+/).filter(w => w.length > 2);
  if (words.length === 0) return null;
  let results = [];
  for (const book of allBooks) {
    if (!book.content) continue;
    for (const [ch, verses] of Object.entries(book.content)) {
      for (const [v, text] of Object.entries(verses)) {
        const lower = text.toLowerCase();
        let matchCount = 0;
        for (const w of words) {
          if (lower.includes(w)) matchCount++;
        }
        if (matchCount > 0) {
          results.push({ book: book.name, chapter: ch, verse: v, text, score: matchCount / words.length });
        }
      }
    }
  }
  if (results.length === 0) return null;
  results.sort((a, b) => b.score - a.score);
  return results.slice(0, 3);
}

const chatFab = document.getElementById('chat-fab');
const chatContainer = document.getElementById('chat-container');
const closeChat = document.getElementById('close-chat');
const chatInput = document.getElementById('chat-input');
const sendChat = document.getElementById('send-chat');
const chatMessages = document.getElementById('chat-messages');

if (chatFab && chatContainer && closeChat && chatInput && sendChat && chatMessages) {
  chatFab.addEventListener('click', () => {
    chatContainer.classList.toggle('hidden');
    if (!chatContainer.classList.contains('hidden')) chatInput.focus();
  });
  closeChat.addEventListener('click', () => chatContainer.classList.add('hidden'));
  sendChat.addEventListener('click', handleChat);
  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleChat();
  });
}

function handleChat() {
  const text = chatInput.value.trim();
  if (!text) return;
  chatInput.value = '';
  addUserMessage(text);
  setTimeout(() => {
    const response = findBestResponse(text);
    if (response) {
      addBotResponse(response.text, response.refs);
    } else {
      const bibleResults = searchBibleData(text);
      if (bibleResults && bibleResults.length > 0) {
        const refs = bibleResults.map(r => ({ ref: `${r.book} ${r.chapter}:${r.verse}`, text: r.text }));
        addBotResponse('J\'ai trouvé ces versets dans la Bible qui pourraient répondre à ta question :', refs);
      } else {
        addBotResponse(
          'Je suis désolé, je n\'ai pas encore appris à répondre à cette question précise. Voici quelques versets bibliques qui peuvent t\'aider dans ta recherche de Dieu :',
          [
            { ref: 'Proverbes 2:3-5', text: 'Si tu appelles la sagesse, et si tu élèves ta voix vers l\'intelligence, alors tu trouveras la connaissance de Dieu.' },
            { ref: 'Jérémie 29:13', text: 'Vous me chercherez, et vous me trouverez, si vous me cherchez de tout votre cœur.' },
            { ref: 'Matthieu 7:7', text: 'Demandez, et l\'on vous donnera ; cherchez, et vous trouverez ; frappez, et l\'on vous ouvrira.' }
          ]
        );
      }
    }
  }, 500);
}

function addUserMessage(text) {
  const div = document.createElement('div');
  div.className = 'chat-msg user';
  div.innerHTML = '<p>' + escapeHtml(text) + '</p>';
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addBotResponse(text, refs) {
  const div = document.createElement('div');
  div.className = 'chat-msg bot';
  let html = '<p>' + text + '</p>';
  if (refs) {
    for (const r of refs) {
      html += '<span class="verse-ref">' + escapeHtml(r.ref) + '</span><div class="verse-content">"' + escapeHtml(r.text) + '"</div>';
    }
  }
  div.innerHTML = html;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}
