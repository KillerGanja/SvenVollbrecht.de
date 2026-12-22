// Short descriptions of the objects, independent of the visible artist texts.
const subjects:Record<string,[string,string]> = {
    "2023":["Skulptur mit Kunststoffarm und Strick","Sculpture with a plastic arm and rope"],
    abflug:["Schwimmweste mit Krawatten","Life jacket with neckties"],
    albtraum:["Wandobjekte aus Kellerleuchten und Spielzeug","Wall pieces with utility lights and toys"],
    bestimmung:["Readymade aus einer Buchstabengirlande","Letter garland readymade"],
    circle:["Rauminstallation mit Einkaufswagen","Installation with a shopping cart"],
    compliance:["Digitale Restitution einer Domain","Digital restitution of a domain name"],
    zustand:["Wandobjekt mit Handschellen","Wall piece with handcuffs"],
    digitalvoid:["Interaktive Videoinstallation mit Türklingel","Interactive video installation with a doorbell"],
    echo:["Skulptur aus Panzerhülse und Signalhorn","Sculpture with a shell casing and horn"],
    "auf-entzug":["Assemblage mit getrockneten Rosen","Assemblage with dried roses"],
    haften:["Partizipative Kunst mit Stuhl und Kaugummi","Participatory art with a chair and chewing gum"],
    "ins-netz-gegangen":["Pokal und Kunstobst im Einkaufsnetz","Trophy and artificial fruit in a shopping net"],
    "klau-claus":["Wandobjekt mit Stoffmaske und Nothammer","Fabric mask and emergency hammer"],
    lebenslauf:["Objekt mit Spielzeug-Hamsterrädern","Object with toy hamster wheels"],
    lullaby:["Rauminstallation mit Krankenhausbett","Installation with a hospital bed"],
    mensch:["Skulptur aus einer Holzgliederpuppe","Sculpture made from a wooden mannequin"],
    nullsummenspiel:["Readymade mit Abakus","Abacus readymade"],
    present:["Wandobjekt mit Kuchenkerzen","Wall piece with birthday candles"],
    programmwahl:["Satellitenschüssel mit Holzkreuzen","Satellite dish with wooden crosses"],
    shitstorm:["Skulptur mit Röhrenfernseher","Sculpture with a CRT television"],
    signs:["Wandinstallation zu künstlicher Intelligenz","Wall installation about artificial intelligence"],
    trust:["Konsumkritisches Readymade mit Rattenfalle","Readymade on consumerism with a rat trap"],
    www:["Skulptur mit Aluminiumbehälter","Sculpture with an aluminium container"]
};
export function subject(slug:string,en:boolean) {
    return subjects[slug]?.[en ? 1 : 0] || "";
}

const summaries:Record<string,[string,string]> = {
    "2023":["Ein schwarzer Kunststoffarm greift aus einer dunklen Pfütze nach einem Strick.","A black plastic arm reaches out of a dark puddle towards a rope."],
    abflug:["An einer Schwimmweste hängen Krawatten. Die Assemblage stellt das Versprechen von Sicherheit infrage.","Neckties hang from a life jacket in an assemblage that questions the promise of safety."],
    albtraum:["Acht Wandobjekte verbinden Kellerleuchten, Spieluhren und Spielzeug mit der Frage nach kindlicher Geborgenheit.","Eight wall pieces bring together utility lights, music boxes and toys to explore childhood security."],
    bestimmung:["Eine Buchstabengirlande beginnt mit einem Seufzer. Das Readymade greift eine vertraute Geste des Feierns auf.","A letter garland begins with a sigh. The readymade draws on a familiar gesture of celebration."],
    circle:["Ein Einkaufswagen, Plastiksäcke und Überwachungskameras bilden eine Rauminstallation über Konsum und Kontrolle.","A shopping cart, plastic bags and surveillance cameras form an installation about consumption and control."],
    compliance:["Die Rückgabe der Domain gallery-weekend-berlin.com wird zur Performance über Eigentum und digitale Restitution.","Returning the domain gallery-weekend-berlin.com becomes a performance about ownership and digital restitution."],
    zustand:["Ein Motor dreht ein Paar Handschellen im Uhrzeigersinn. Die Handschellen schließen sich nie.","A motor turns a pair of handcuffs clockwise. They never close."],
    digitalvoid:["Die ortsspezifische Videoinstallation versperrt den Zugang zu einem Raum. Eine Türklingel löst einen Schrei aus.","The site-specific video installation blocks access to a room. A doorbell triggers a scream."],
    echo:["Eine Hülse aus einem Leopard 1 trifft auf ein Jagdhorn. Die Skulptur verbindet militärische und rituelle Signale.","A Leopard 1 shell casing meets a hunting horn in a sculpture that combines military and ritual signals."],
    "auf-entzug":["Ein goldener Plastikbecher und vertrocknete Rosen erzählen von der emotionalen Bindung an Marken.","A golden plastic cup and dried roses explore the emotional pull of brands."],
    haften:["Besucher hinterlassen gekauten Kaugummi auf einem Holzstuhl. Mit jedem Beitrag verändert sich die partizipative Arbeit.","Visitors leave chewed gum on a wooden chair. Each contribution changes this participatory artwork."],
    "ins-netz-gegangen":["Eine Nachbildung des WM-Pokals liegt zwischen künstlichen Früchten in einem Einkaufsnetz aus Baumwolle.","A replica World Cup trophy sits among artificial fruit in a cotton shopping net."],
    "klau-claus":["Eine rote Stoffmaske und ein Nothammer treffen in einem gerahmten Wandobjekt aufeinander.","A red fabric mask and an emergency hammer meet in a framed wall piece."],
    lebenslauf:["Zwei Spielzeughamster und ihre Laufräder zeigen Bewegung, die nirgendwohin führt.","Two toy hamsters and their wheels turn movement into a form of standstill."],
    lullaby:["Ein Krankenhausbett mit Betthimmel verbindet in dieser Rauminstallation Bilder von Geburt und Tod.","A hospital bed with a canopy brings images of birth and death together in this installation."],
    mensch:["Fünf Skulpturen aus veränderten Holzgliederpuppen beschäftigen sich mit körperlicher und seelischer Verletzlichkeit.","Five sculptures made from altered wooden mannequins explore physical and emotional vulnerability."],
    nullsummenspiel:["Ein Abakus wird zum politischen Readymade über den Krieg zwischen Russland und der Ukraine.","An abacus becomes a political readymade about the war between Russia and Ukraine."],
    present:["Drei verpackte Ziffernkerzen verbinden das Ritual des Geburtstags mit industrieller Massenproduktion.","Three packaged number candles connect the birthday ritual with industrial mass production."],
    programmwahl:["Vor der Bundestagswahl 2025 entstand dieses Wandobjekt aus einer Satellitenschüssel und Holzkreuzen.","A satellite dish and wooden crosses form a wall piece made ahead of the 2025 German federal election."],
    shitstorm:["Ein Saugnapf haftet am Bildschirm eines Röhrenfernsehers. Die Skulptur verändert die Funktion eines Alltagsgeräts.","A suction cup clings to the screen of a CRT television, transforming an everyday appliance."],
    signs:["Die Wandinstallation aus Metallzaun und Plakaten fragt, wie künstliche Intelligenz Menschen verändert.","A wall installation using metal fencing and posters asks how artificial intelligence changes people."],
    trust:["Eine Plastikgurke steckt in einer Rattenfalle am Einkaufskorb. Das Wandobjekt hinterfragt Vertrauen in die Lebensmittelindustrie.","A plastic cucumber sits in a rat trap on a shopping basket. The work questions trust in the food industry."],
    www:["Eine Skulptur aus einem Aluminiumbehälter und veränderter Industriegrafik übersetzt die Suche nach digitalen Reizen in ein Objekt.","An aluminium container and altered industrial graphics give physical form to the search for digital stimulation."]
};
export function summary(slug:string,en:boolean) {return summaries[slug]?.[en ? 1 : 0] || "";}
