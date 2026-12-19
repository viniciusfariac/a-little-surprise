// Lê todas as imagens da pasta uma vez só
const modulos = import.meta.glob("/src/assets/fotos/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

// img("1.jpg") devolve o endereço da imagem src/assets/fotos/1.jpg
export const img = (nome: string): string =>
  modulos[`/src/assets/fotos/${nome}`] ?? "";

export interface Bloco {
  texto: string;
  imagem?: string; // sem imagem = só o texto
  lado?: "esquerda" | "direita"; // opcional: se omitir, alterna sozinho
}

export interface Foto {
  id: string;
  titulo: string;
  data?: string;
  capa: string; // a imagem que aparece no carrossel
  blocos: Bloco[];
}

export const fotos: Foto[] = [
  {
    id: "1",
    titulo: "O retorno",
    data: "06 de julho de 2026",
    capa: img("1-return_cover.jpeg"),
    blocos: [
      { imagem: img("1-return_cover.jpeg"), texto: "Esse dia foi a nossa primeira saida depois que voltamos, nada mais justo, do que ser um piquinique no mesmo lugar que te teve o nosso pedido de namoro. Acredito ter sido um momento muito especial, eu estava muito animado para o pedido, ainda mais quando nós voltamos, para mim foi um recomeço." },
      { imagem: img("1-return_first.jpeg"), texto: "Recomeço essse para dessa vez fazermos dar certo, nós dois juntos, você me faz ser um homem incrível, só tenho a te agradecer por isso. Esse carrosel eu apelidei de return, da para interpretar como 'O retorno', que é o que significou todo esse momento, nosso retorno, mas dessa vez mais forte." },
      { imagem: img("1-return_second.jpeg"), texto: "Esse dia foi incrível, para mim uma das nossas melhores saídas, a gente não fez nada novo, mas dessa vez a gente queria estar junto, a companhia um do outro e valorizamos isso. A gente fez o melhor piquinique e o melhor momento de todos, é muito especial estar compartilhando esses momentos da vida com você, sou muito grato a isso todos os dias, obrigado por ter me escutado de novo aquele dia na academia, pude ser mais feliz desse jeito." },
      { texto: "Ganbatte meu amor." },
      { texto: "Juntos vamos muito longe" }
    ],
  },
  {
    id: "2",
    titulo: "Festa da Ana",
    data: "20 de novembro de 2026",
    capa: img("2-party_cover.jpeg"),
    blocos: [
      { imagem: img("2-party_cover.jpeg"), texto: "Esse foi um momento especial para nós também, porque eu acredito que a gente nunca foi em uma festa tão longe e tão tarde, é muito prazeroso estar nesses momentos com você, me sinto muito grato e é neles que eu vejo a menina que quero continuar namorando e me casar." },
      { imagem: img("2-party_first.jpeg"), texto: "Meu amor, eu te amo muito, sei que as vezes posso ser meio chato com bebidas, mas é porque me importo com você, lógico que confio em você, mas ainda sim fico muito preocupado. Tenho um sentimento de querer te proteger, então, por isso me sinto nesse dever, sei que você sabe se cuidar sozinha, mas amo muito você e sempre quero estar cuidando de você." },
      { imagem: img("2-party_second.jpeg"), texto: "Até porque, foi esse um dos motivos que a gente voltou e está tendo esse relacionamento incrível. Quero ter uma família com você, eu te amo muito meu amor, obrigado por cada momento, até os pequenos e cada as discussões, até as que eu reclamo, sei que todas são muito importantes para a gente crescer juntos e se tornar um casal cada vez melhor." },
      { imagem: img("2-party_third.jpeg"), texto: "Eu te amo muito mor, só para você saber, eu amo essas fotos que tirei de você lá e essas fotos que você tirou tomando esse drink, foi incrível e você tava linda em todas. São minhas fotos favoritas e eu sou completamente apaixonadas por elas e pela mulher maravilhosa que você é." },
      { texto: "Amo-te" },
    ],
  },
  {
    id: "3",
    titulo: "Dia do estágio",
    data: "17 de dezembro de 2026",
    capa: img("3-internship_cover.jpeg"),
    blocos: [
      { imagem: img("3-internship_cover.jpeg"), texto: "Esse foi um dia incrível para mim e sou muito grato por você fazer parte dele, nem acreditei quando meu amor chegou com vários presentes e cardinhas, isso mostrou para mim mais uma vez o quanto você se importa comigo e o quanto eu quero merecer tudo isso que você faz para mim. Sou muito grato de coração por você estar nesses momentos especiais para mim que acabam sendo especiais para você." },
      { imagem: img("3-internship_first.jpeg"), texto: "Amor, para mim esse dia foi ontem, e ontem foi um dos melhores dias da minha vida, um dos dias mais prazerosos e sou muito grato de poder ter compartilhado com você. Quando nós estivermos velinhos e tivermos filhos, vou me sentir muito grato de contar esses momentos para nossos filhos e eles saberem a pessoa incrível que você é, tenho certeza que eles já vão saber, mas vou contar para saberem mais ainda da nossa história e como você foi importante para mim em todos os momentos da minha vida, para que eles busquem relacionamentos como o nosso." },
      { imagem: img("3-internship_second.jpeg"), texto: "Claro que nosso relacionamento teve vários altos e baixos, porém é um relacionamento que fico muito feliz de ter constroído com você, porque afinal, é nosso relacionamento, nada é melhor do que o que estamos construindo. Tenho certeza, nossos futuros filhos vão olhar para isso muito feliz e com muita admiração." },
      { texto: "Não sei se algum dia foi retribuir todo esse esforço que você faz por mim, espero que eu esteja conseguindo, porque eu sou muito grato e amo muito a mulher que você vem se tornando." }
    ],
  },
  {
    id: "4",
    titulo: "Escola",
    data: "2024 - 2026",
    capa: img("4-school_cover.jpeg"),
    blocos: [
      { imagem: img("4-school_cover.jpeg"), texto: "Dessa vez, não vou falar de um momento mas de uma fase da nossa vida, essa é a fase da nossa escola. Pra mim, a fase mais dificil do nosso relacionamento e da minha vida até agora, a gente não era tão maduro, se machucou muito, mas aprendendou muito com isso. Cada discussão, cada momento, ensinou muita coisa pra gente. Nós brigavamos muito, muito mesmo, todo dia era uma discussão por um motivo as vezes que não fazia sentido discutir, mas isso ensinou a gente construir uma relação mais madura, acredito que agora a gente consegue ir para lugares muito mais longe, graças aquelas discussões." },
      { imagem: img("4-school_first.jpeg"), texto: "Além das discussões, nós tivemos muitos momentos juntos, foi lá que nós conhecemos e hoje estamos aqui juntos, sou muito grato pelo Vinicius do passado ter escolhido voltar para o Victorino, porque isso não foi apenas para um estudo melhor, mas foi para encontrar a mulher para a minha vida, a mulher que eu quero que seja ela até o final, com meus filhos, que aprendemos juntos a ser pais e como vamos ensinar aos nossos filhos o que sabemos hoje." },
      { imagem: img("4-school_second.jpeg"), texto: "Foi graças a escola que estamos juntos hoje, então podemos falar que não gostamos de lá, mas temos que ser muito grato por cada momento que passamos juntos nesse ambiente e que moldaram a gente ser o que nós somos hoje, e poxa, a mulher maravilhosa que você é e que eu pude ver evoluindo, virando essa pessoa maravilhosa." },
      { imagem: img("4-school_third.jpeg"), texto: "O dia da formatura foi um dos momentos que eu mais me emocionei, não apenas por acabar um ciclo, mas por ver você acabando esse ciclo e se formando ao meu lado, ver o inicio da nossa jornada e como vamos construilas juntos. Vamos concordar, que baita jornada essa nossa, fico feliz pelo fim do ciclo e que a gente possa ter muitos mais ciclos juntos. " },
      { imagem: img("4-school_fourth.jpeg"), texto: "Essa foto para mim é uma das fotos que vou mostrar com orgulho para os nossos filhos, mostrar como a gente era na escola e como eramos felizes. Falar daquela menina que não quis postar essa fotona nossa, porque ela não tinha senso né, vamos concordar, que foto maravilhosa essa nossa. Te amo muitoooo meu amor." },
      { imagem: img("4-school_fifth.jpeg"), texto: "Pode parecer bobo, mas essa foto eu tinha acabado de ganhar o interclasse e fiquei muito feliz, lembrando do passado, a gente ligava muito para isso, e todo seu apoio durante essa etapa foi essencial. Você mostrou para mim que até em pequenas conquistas você vai estar ao meu lado, eu te amo por isso, amo muito mesmo, muito obrigado por cada momento meu amor." },
      { texto: "Espero eternelizar essa fase de nossas vidas, porque foi quando nós conhecemos, simplesmente a melhor fase da vida para mim, sou eternamente grato por ter te mandado mensagem aquele dia no instagram, não tinha como ser diferente." }
    ],
  },
  {
    id: "5",
    titulo: "Forma",
    capa: img("5-forma_cover.jpeg"),
    blocos: [
      { imagem: img("5-forma_cover.jpeg"), texto: "Calma, eu sei que você não gostou muito da forma, mas eu quero te falar um pouquinho sobre isso, mesmo agora pós o momento. Eu sei que a forma não foi como suas expectativas, você estava esperando algo muito muito foda, eu também, mas foi muito foda, não muito muito foda." },
      { imagem: img("5-forma_first.jpeg"), texto: "A forma foi uma viagem única com meu amor, primeira vez nossa andando de avião, primeira vez nossa na zona sul do Brasil, primeira vez nossa em uma praia tão tão gelada, primeira vez nossa em uma viagem juntos sem pais. Pra mim foi um momento único e graças a Deus eu pude compartilhar com você, foi incrível, podia ter sido melhor, mas o que foi já foi, agora a gente vai ter que fazer muitas outras viagens para recompensar KKKKKKKK" },
      { imagem: img("5-forma_second.jpeg"), texto: "Meu amor, eu espero fazer muitas viagens com você ao longo desses próximos anos, talvez não de logo de cara, mas pode ter certeza que vou ser muito feliz viajando pelo mundo e pelo Brasil todo com você. Minha futura médica vai ganhar muito dinheiro e eu também, então vamos decolar o mundo todo, vai ser incrível fazer isso com você, vamos conseguir." },
      { imagem: img("5-forma_third.jpeg"), texto: "Espero que você nunca perca esse seu brilho, esse seu sorriso maravilhoso e que eu consiga contribuir para esse brilho e sorriso. Espero que tenhamos momentos maravilhosos juntos, espero que hoje esteja sendo um dia incrível (dia 21/12/2026)." },
      { texto: "ESPERO TER MUITAS VIAGENS AO SEU LADO, AMO-TE MUITO" }
    ],
  },
];