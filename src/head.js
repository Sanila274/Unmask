
{
// IPIP 50-item Big Five markers, in the original order.
// Statement n belongs to trait (n-1) % 5. A leading "-" means it is scored in reverse.
const ITEMS=[
"am the life of the party","-feel little concern for others","am always prepared","-get stressed out easily","have a rich vocabulary",
"-don't talk a lot","am interested in people","-leave my belongings around","am relaxed most of the time","-have difficulty understanding abstract ideas",
"feel comfortable around people","-insult people","pay attention to details","-worry about things","have a vivid imagination",
"-keep in the background","sympathize with others' feelings","-make a mess of things","seldom feel blue","-am not interested in abstract ideas",
"start conversations","-am not interested in other people's problems","get chores done right away","-am easily disturbed","have excellent ideas",
"-have little to say","have a soft heart","-often forget to put things back in their proper place","-get upset easily","-do not have a good imagination",
"talk to a lot of different people at parties","-am not really interested in others","like order","-change my mood a lot","am quick to understand things",
"-don't like to draw attention to myself","take time out for others","-shirk my duties","-have frequent mood swings","use difficult words",
"don't mind being the center of attention","feel others' emotions","follow a schedule","-get irritated easily","spend time reflecting on things",
"-am quiet around strangers","make people feel at ease","am exacting in my work","-often feel blue","am full of ideas"];
const HINT={0:"The fun, lively one that others gather around",9:"Abstract: about ideas, not things you can touch",18:"Seldom: rarely. Blue: sad",19:"Abstract: about ideas, not things you can touch",22:"Chores: small jobs at home",37:"Shirk: avoid doing",47:"Exacting: strict about getting it right",48:"Blue: sad"};
const LABEL=["Disagree","Slightly disagree","Neutral","Slightly agree","Agree"];
const ERR=.5; // likely error of a score, from the reliability tests in TESTS.md
// Statement pairs that pull against each other: [a, b, does disagreeing with both also clash?]
const PAIRS=[[20,25,0],[40,35,1],[6,31,1],[14,29,1],[8,3,0],[18,48,0],[32,17,0]];
const TRAITS=[
["Extraversion","Quiet","Outgoing","You mostly describe yourself as quiet: you let others start the talking and would rather not be watched.","You describe yourself as social in some ways and quiet in others.","You mostly describe yourself as outgoing: you start conversations and are at ease being looked at."],
["Agreeableness","Detached","Warm","You mostly describe yourself as keeping some distance from other people's feelings and problems.","You describe yourself as caring about people in some ways and keeping your distance in others.","You mostly describe yourself as tuned in to how others feel, and willing to give them your time."],
["Conscientiousness","Loose","Organized","You mostly describe yourself as loose about order, chores and schedules.","You describe yourself as organized about some things and loose about others.","You mostly describe yourself as prepared and orderly, and quick to finish what needs doing."],
["Emotional steadiness","Easily stirred","Steady","You mostly describe yourself as feeling stress and mood changes easily.","You describe yourself as steady in some ways and easily stirred in others.","You mostly describe yourself as calm, with moods that do not swing much."],
["Imagination and ideas","Practical","Imaginative","You mostly describe yourself as preferring concrete things to abstract ideas.","You describe yourself as drawn to ideas in some ways and practical in others.","You mostly describe yourself as full of ideas and at home with abstract thinking."]];
// The 12 themes of the Full version, and 4 more for "Go deeper". Every theme has two sides, A and B.
// say: 6 or 12 statements (a leading "-" leans to side B). Everyone rates 3; the others are only asked where something is still open.
// show: 16 or 24 situations [question, side A, side B]. type: w what you would do, d what you did, c who you choose.
// pool: which of them happen close to home, and which out in the world, in the order they are asked. A second run starts with the other half.
// said / chose: how the report words side A and side B. ask: [said A but chose B, said B but chose A].
