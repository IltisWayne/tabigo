// Wortschatz. Eine Zeile pro Karte:
// Japanisch | Lesung (Kana, Partikeln mit Leerzeichen getrennt) | Deutsch | Stufe 1-3 | Beispielsatz | Lesung | Übersetzung | Hinweis
// Die Karten-ID ist "deck:Japanisch". Japanisch nachträglich zu ändern setzt den Lernstand der Karte zurück.
const DECKS = [
{id:'camp',k:'焚',name:'Camping und Natur',src:'passend zu Laid-Back Camp und Solo Camping for Two',c:'plum',w:`
キャンプ場|キャンプじょう|Campingplatz|1|キャンプ場はどこですか。|キャンプじょう は どこ です か|Wo ist der Campingplatz?
テント|テント|Zelt|1|湖のそばにテントを張ります。|みずうみ の そば に テント を はります|Ich baue das Zelt am See auf.|張る (haru) heißt spannen, aufbauen.
焚き火|たきび|Lagerfeuer|1|焚き火は暖かいですね。|たきび は あたたかい です ね|So ein Lagerfeuer ist schön warm.
薪|まき|Brennholz|2|薪を一束ください。|まき を ひとたば ください|Ein Bündel Brennholz, bitte.
寝袋|ねぶくろ|Schlafsack|2|この寝袋は冬でも使えます。|この ねぶくろ は ふゆ でも つかえます|Diesen Schlafsack kann man auch im Winter benutzen.
松ぼっくり|まつぼっくり|Kiefernzapfen|3|松ぼっくりはよく燃えます。|まつぼっくり は よく もえます|Kiefernzapfen brennen gut.|Beliebter natürlicher Anzünder.
火起こし|ひおこし|Feuermachen|3|火起こしは難しいです。|ひおこし は むずかしい です|Feuermachen ist schwierig.
直火禁止|じかびきんし|offenes Feuer direkt am Boden verboten|3|ここは直火禁止です。|ここ は じかびきんし です|Hier ist Feuer direkt auf dem Boden verboten.|Auf vielen Plätzen Pflicht: Feuerschale (焚き火台, takibidai).
焚き火台|たきびだい|Feuerschale|2|焚き火台を借りられますか。|たきびだい を かりられます か|Kann ich eine Feuerschale ausleihen?
炊事場|すいじば|Koch- und Spülplatz|3|炊事場は夜も使えますか。|すいじば は よる も つかえます か|Kann man den Spülplatz auch nachts benutzen?
受付|うけつけ|Anmeldung, Rezeption|2|受付は何時までですか。|うけつけ は なんじ まで です か|Bis wann ist die Anmeldung geöffnet?
富士山|ふじさん|der Berg Fuji|1|今日は富士山が見えます。|きょう は ふじさん が みえます|Heute kann man den Fuji sehen.
湖|みずうみ|See|2|朝の湖はとても静かです。|あさ の みずうみ は とても しずか です|Am Morgen ist der See sehr still.
山|やま|Berg|1|あの山に登りたいです。|あの やま に のぼりたい です|Ich möchte auf den Berg dort steigen.
星空|ほしぞら|Sternenhimmel|2|星空がきれいですね。|ほしぞら が きれい です ね|Der Sternenhimmel ist schön, nicht wahr?
寒い|さむい|kalt (Wetter)|1|夜は寒いです。|よる は さむい です|Nachts ist es kalt.|Nur für Luft und Wetter. Gegenstände und Getränke: 冷たい (tsumetai).
天気|てんき|Wetter|1|明日の天気はどうですか。|あした の てんき は どう です か|Wie wird das Wetter morgen?
雨|あめ|Regen|1|雨が降りそうです。|あめ が ふりそう です|Es sieht nach Regen aus.
風|かぜ|Wind|2|風が強いので、気をつけて。|かぜ が つよい ので きをつけて|Der Wind ist stark, pass auf.
熊|くま|Bär|2|この辺に熊が出ますか。|この へん に くま が でます か|Gibt es hier in der Gegend Bären?|Auf Schildern oft: 熊出没注意 (kuma shutsubotsu chuui).
一人|ひとり|allein, eine Person|1|一人でキャンプをします。|ひとり で キャンプ を します|Ich campe allein.
初心者|しょしんしゃ|Anfänger|2|私はキャンプの初心者です。|わたし は キャンプ の しょしんしゃ です|Ich bin Camping-Anfänger.
焼く|やく|braten, grillen|2|肉と野菜を焼きましょう。|にく と やさい を やきましょう|Lass uns Fleisch und Gemüse grillen.
静か|しずか|ruhig, still|1|静かな場所が好きです。|しずか な ばしょ が すき です|Ich mag ruhige Orte.
消灯時間|しょうとうじかん|Nachtruhe (Licht aus)|3|消灯時間は十時です。|しょうとうじかん は じゅうじ です|Ab zehn Uhr ist das Licht aus.
ゴミ|ゴミ|Müll|1|ゴミは持ち帰ってください。|ゴミ は もちかえって ください|Bitte nehmen Sie Ihren Müll mit nach Hause.
`},
{id:'reise',k:'旅',name:'Unterwegs',src:'passend zu Zatsu Tabi: That’s Journey',c:'teal',w:`
旅|たび|Reise|1|旅に出たいです。|たび に でたい です|Ich möchte auf Reisen gehen.|Klingt nach Abenteuer. Sachlicher ist 旅行 (ryokou).
雑|ざつ|grob, nachlässig, ungeplant|3|計画が雑です。|けいかく が ざつ です|Der Plan ist ziemlich grob.|Daher kommt der Titel Zatsu Tabi.
電車|でんしゃ|Zug, Bahn|1|この電車は京都に行きますか。|この でんしゃ は きょうと に いきます か|Fährt dieser Zug nach Kyoto?
駅|えき|Bahnhof|1|駅まで歩いて十分です。|えき まで あるいて じゅっぷん です|Zum Bahnhof sind es zu Fuß zehn Minuten.
切符|きっぷ|Fahrkarte|1|切符をなくしました。|きっぷ を なくしました|Ich habe meine Fahrkarte verloren.
新幹線|しんかんせん|Shinkansen|1|新幹線で東京に行きます。|しんかんせん で とうきょう に いきます|Ich fahre mit dem Shinkansen nach Tokio.
乗り換え|のりかえ|Umsteigen|2|乗り換えは必要ですか。|のりかえ は ひつよう です か|Muss man umsteigen?
各駅停車|かくえきていしゃ|Zug mit Halt an jeder Station|3|各駅停車でゆっくり行きます。|かくえきていしゃ で ゆっくり いきます|Ich fahre gemütlich mit dem Bummelzug.
終電|しゅうでん|letzter Zug des Tages|2|終電は何時ですか。|しゅうでん は なんじ です か|Wann fährt der letzte Zug?
夜行バス|やこうバス|Nachtbus|2|夜行バスは安いです。|やこうバス は やすい です|Der Nachtbus ist günstig.
船|ふね|Schiff|2|島まで船で行きます。|しま まで ふね で いきます|Zur Insel fahre ich mit dem Schiff.
島|しま|Insel|2|小さい島に泊まりました。|ちいさい しま に とまりました|Ich habe auf einer kleinen Insel übernachtet.
宿|やど|Unterkunft|2|今夜の宿を探しています。|こんや の やど を さがしています|Ich suche eine Unterkunft für heute Nacht.
旅館|りょかん|traditionelles Gasthaus|1|旅館に一泊します。|りょかん に いっぱく します|Ich übernachte einmal im Ryokan.
素泊まり|すどまり|Übernachtung ohne Mahlzeiten|3|素泊まりでお願いします。|すどまり で おねがいします|Bitte ohne Mahlzeiten.
温泉|おんせん|heiße Quelle, Thermalbad|1|温泉に入りたいです。|おんせん に はいりたい です|Ich möchte in ein Onsen.
露天風呂|ろてんぶろ|Bad im Freien|2|露天風呂から海が見えます。|ろてんぶろ から うみ が みえます|Vom Außenbad aus sieht man das Meer.
神社|じんじゃ|Shinto-Schrein|1|神社にお参りします。|じんじゃ に おまいり します|Ich besuche den Schrein und bete dort.
お寺|おてら|buddhistischer Tempel|1|古いお寺が多いです。|ふるい おてら が おおい です|Es gibt viele alte Tempel.
階段|かいだん|Treppe|2|階段が長くて疲れました。|かいだん が ながくて つかれました|Die Treppe war so lang, dass ich müde bin.
名物|めいぶつ|regionale Spezialität|2|ここの名物は何ですか。|ここ の めいぶつ は なん です か|Was ist die Spezialität hier?
お土産|おみやげ|Mitbringsel|1|友達にお土産を買います。|ともだち に おみやげ を かいます|Ich kaufe Mitbringsel für meine Freunde.
日帰り|ひがえり|Tagesausflug|2|日帰りで日光に行きました。|ひがえり で にっこう に いきました|Ich habe einen Tagesausflug nach Nikko gemacht.
道に迷う|みち に まよう|sich verlaufen|2|道に迷いました。|みち に まよいました|Ich habe mich verlaufen.
一人旅|ひとりたび|Alleinreise|2|一人旅は自由です。|ひとりたび は じゆう です|Allein zu reisen heißt, frei zu sein.
投票|とうひょう|Abstimmung|3|投票で行き先を決めます。|とうひょう で いきさき を きめます|Das Ziel wird per Abstimmung entschieden.
漫画家|まんがか|Mangazeichner|2|漫画家になりたいです。|まんがか に なりたい です|Ich möchte Manga zeichnen, beruflich.
`},
{id:'foto',k:'写',name:'Fotos und Ausflüge',src:'passend zu mono',c:'red',w:`
写真|しゃしん|Foto|1|写真を撮ってもいいですか。|しゃしん を とって も いい です か|Darf ich ein Foto machen?
撮る|とる|aufnehmen (Foto, Video)|1|富士山を撮りたいです。|ふじさん を とりたい です|Ich möchte den Fuji fotografieren.
動画|どうが|Video|2|動画も撮れます。|どうが も とれます|Man kann auch Videos aufnehmen.
撮影禁止|さつえいきんし|Fotografieren verboten|2|館内は撮影禁止です。|かんない は さつえいきんし です|Im Gebäude ist Fotografieren verboten.
自撮り|じどり|Selfie|2|一緒に自撮りしよう。|いっしょ に じどり しよう|Lass uns zusammen ein Selfie machen.
三脚|さんきゃく|Stativ|3|三脚を使ってもいいですか。|さんきゃく を つかって も いい です か|Darf ich ein Stativ benutzen?
逆光|ぎゃっこう|Gegenlicht|3|逆光で顔が暗いです。|ぎゃっこう で かお が くらい です|Wegen des Gegenlichts ist das Gesicht dunkel.
充電|じゅうでん|Aufladen|2|ここで充電できますか。|ここ で じゅうでん できます か|Kann ich hier etwas aufladen?
電池|でんち|Batterie|2|電池が切れました。|でんち が きれました|Die Batterie ist leer.
編集|へんしゅう|Bearbeitung, Schnitt|3|動画を編集しています。|どうが を へんしゅう しています|Ich schneide gerade das Video.
部活|ぶかつ|Schulclub|2|部活は写真部です。|ぶかつ は しゃしんぶ です|Ich bin im Fotoclub.
先輩|せんぱい|ältere Mitschülerin, älterer Kollege|1|先輩、待ってください。|せんぱい まって ください|Senpai, warte bitte!
猫|ねこ|Katze|1|猫が寝ています。|ねこ が ねています|Die Katze schläft.
夕日|ゆうひ|Abendsonne|2|夕日がきれいです。|ゆうひ が きれい です|Die Abendsonne ist schön.
景色|けしき|Landschaft, Aussicht|1|景色が最高です。|けしき が さいこう です|Die Aussicht ist großartig.
絶景|ぜっけい|atemberaubende Aussicht|3|ここは絶景スポットです。|ここ は ぜっけい スポット です|Hier hat man eine atemberaubende Aussicht.
展望台|てんぼうだい|Aussichtsplattform|2|展望台まで歩きましょう。|てんぼうだい まで あるきましょう|Gehen wir zur Aussichtsplattform.
寄り道|よりみち|Umweg, Zwischenstopp|3|帰りに寄り道しよう。|かえり に よりみち しよう|Machen wir auf dem Rückweg noch einen Abstecher.
聖地巡礼|せいちじゅんれい|Besuch von Anime-Schauplätzen|3|聖地巡礼に来ました。|せいちじゅんれい に きました|Ich bin hier, um Anime-Schauplätze zu besuchen.|Wörtlich: Pilgerfahrt zu heiligen Stätten.
心霊スポット|しんれいスポット|Spukort|3|そこは有名な心霊スポットです。|そこ は ゆうめい な しんれいスポット です|Das ist ein bekannter Spukort.
山梨|やまなし|Präfektur Yamanashi|2|山梨はぶどうが有名です。|やまなし は ぶどう が ゆうめい です|Yamanashi ist für Trauben bekannt.
楽しみ|たのしみ|Vorfreude|1|明日が楽しみです。|あした が たのしみ です|Ich freue mich auf morgen.
`},
{id:'super',k:'煙',name:'Supermarkt und Feierabend',src:'passend zu Smoking Behind the Supermarket with You',c:'plum',w:`
スーパー|スーパー|Supermarkt|1|仕事の後、スーパーに行きます。|しごと の あと スーパー に いきます|Nach der Arbeit gehe ich in den Supermarkt.
レジ|レジ|Kasse|1|レジはあちらです。|レジ は あちら です|Die Kasse ist dort drüben.
店員|てんいん|Verkäufer, Angestellte im Laden|1|店員さんに聞きましょう。|てんいん さん に ききましょう|Fragen wir jemanden vom Personal.
袋|ふくろ|Tüte|1|袋はいりません。|ふくろ は いりません|Ich brauche keine Tüte.|Tüten kosten in Japan meist ein paar Yen.
笑顔|えがお|Lächeln|2|笑顔が素敵ですね。|えがお が すてき です ね|Du hast ein schönes Lächeln.
タバコ|タバコ|Zigarette|1|タバコを吸ってもいいですか。|タバコ を すって も いい です か|Darf ich rauchen?
喫煙所|きつえんじょ|Raucherbereich|2|喫煙所はどこですか。|きつえんじょ は どこ です か|Wo ist der Raucherbereich?|Auf der Straße zu rauchen ist vielerorts verboten.
禁煙|きんえん|Rauchverbot, Nichtraucher|2|この店は全席禁煙です。|この みせ は ぜんせき きんえん です|In diesem Lokal ist überall Rauchverbot.
一服|いっぷく|Rauch- oder Teepause|3|ちょっと一服しませんか。|ちょっと いっぷく しません か|Wollen wir kurz Pause machen?
灰皿|はいざら|Aschenbecher|3|灰皿をください。|はいざら を ください|Einen Aschenbecher, bitte.
裏|うら|Rückseite, dahinter|2|店の裏で待っています。|みせ の うら で まっています|Ich warte hinter dem Laden.
残業|ざんぎょう|Überstunden|2|今日も残業です。|きょう も ざんぎょう です|Heute wieder Überstunden.
会社員|かいしゃいん|Angestellter|1|私は会社員です。|わたし は かいしゃいん です|Ich bin Angestellter.
上司|じょうし|Vorgesetzter|3|上司に怒られました。|じょうし に おこられました|Mein Chef hat mit mir geschimpft.
疲れた|つかれた|ich bin müde, erschöpft|1|今日は本当に疲れた。|きょう は ほんとう に つかれた|Heute bin ich wirklich erledigt.
缶コーヒー|かんコーヒー|Dosenkaffee|2|缶コーヒーをおごるよ。|かんコーヒー を おごる よ|Ich geb dir einen Dosenkaffee aus.
弁当|べんとう|Bento, Lunchbox|1|お弁当を温めてください。|おべんとう を あたためて ください|Bitte wärmen Sie das Bento auf.
惣菜|そうざい|fertige Speisen von der Theke|3|夕方は惣菜が安いです。|ゆうがた は そうざい が やすい です|Abends sind die fertigen Speisen günstig.
半額|はんがく|halber Preis|2|このお弁当は半額です。|この おべんとう は はんがく です|Dieses Bento kostet die Hälfte.|Auf Aufklebern im Supermarkt am Abend.
割引|わりびき|Rabatt|2|学生割引はありますか。|がくせい わりびき は あります か|Gibt es Studentenrabatt?
常連|じょうれん|Stammgast|3|彼はこの店の常連です。|かれ は この みせ の じょうれん です|Er ist Stammgast in diesem Laden.
癒される|いやされる|sich beruhigt und getröstet fühlen|3|猫に癒されます。|ねこ に いやされます|Katzen tun meiner Seele gut.
からかう|からかう|necken, aufziehen|3|からかわないでください。|からかわないで ください|Zieh mich bitte nicht auf.
照れる|てれる|verlegen werden|3|そう言われると照れるな。|そう いわれる と てれる な|Da werde ich ja verlegen.
気づく|きづく|bemerken|3|全然気づかなかった。|ぜんぜん きづかなかった|Das habe ich überhaupt nicht bemerkt.
`},
{id:'slang',k:'話',name:'Umgangssprache',src:'typisch für Dialoge in allen fünf Serien',c:'red',w:`
やばい|やばい|krass (gut oder schlecht)|1|この景色、やばい！|この けしき やばい|Diese Aussicht ist der Hammer!|Nur unter Freunden.
マジで|マジ で|echt, im Ernst|1|え、マジで？|え マジ で|Was, im Ernst?
めっちゃ|めっちゃ|total, mega|1|これ、めっちゃおいしい。|これ めっちゃ おいしい|Das schmeckt mega gut.|Ursprünglich aus der Region Kansai.
すごい|すごい|toll, unglaublich|1|すごいですね！|すごい です ね|Das ist ja toll!|Locker ausgesprochen auch すげえ (sugee).
うまい|うまい|lecker; gekonnt|1|肉、うまい！|にく うまい|Das Fleisch ist lecker!|Salopper als おいしい (oishii).
いただきます|いただきます|sagt man vor dem Essen|1|では、いただきます。|で は いただきます|Dann guten Appetit.
ごちそうさま|ごちそうさま|sagt man nach dem Essen|1|ごちそうさまでした。|ごちそうさま でした|Danke für das Essen.|Auch beim Verlassen eines Restaurants üblich.
お疲れ|おつかれ|gute Arbeit; Hallo oder Tschüss nach der Arbeit|1|お疲れさまです。|おつかれさま です|Danke für deine Mühe.
とりあえず|とりあえず|erst mal|2|とりあえずビール！|とりあえず ビール|Erst mal ein Bier!
やっぱり|やっぱり|doch, wie erwartet|2|やっぱりこっちにします。|やっぱり こっち に します|Ich nehme doch lieber das hier.|Kurzform: やっぱ (yappa).
なんか|なんか|irgendwie, irgendwas|2|なんか寒くない？|なんか さむくない|Ist es nicht irgendwie kalt?
ていうか|て いう か|beziehungsweise, eigentlich|3|ていうか、もう十時だよ。|て いう か もう じゅうじ だ よ|Übrigens, es ist schon zehn.
しょうがない|しょうがない|da kann man nichts machen|2|雨だし、しょうがないね。|あめ だ し しょうがない ね|Es regnet halt, da kann man nichts machen.
別に|べつに|nicht besonders, schon gut|2|別に怒ってないよ。|べつに おこってない よ|Ich bin gar nicht sauer.|Allein gesagt klingt es schnell abweisend.
なるほど|なるほど|ach so, verstehe|1|なるほど、分かりました。|なるほど わかりました|Ach so, verstanden.
大丈夫|だいじょうぶ|in Ordnung; nein, danke|1|袋は大丈夫です。|ふくろ は だいじょうぶ です|Eine Tüte brauche ich nicht, danke.|Kann auch eine höfliche Ablehnung sein.
うける|うける|zum Schreien komisch|3|それ、うける。|それ うける|Das ist ja witzig.
だるい|だるい|schlapp; nervig|3|朝からだるい。|あさ から だるい|Ich bin schon seit dem Morgen schlapp.
いいじゃん|いい じゃん|ist doch gut|2|いいじゃん、行こうよ。|いい じゃん いこう よ|Passt doch, lass uns gehen!
忘れちゃった|わすれちゃった|hab ich leider vergessen|2|傘、忘れちゃった。|かさ わすれちゃった|Mist, ich habe den Schirm vergessen.|〜ちゃった ist kurz für 〜てしまった.
了解|りょうかい|verstanden, geht klar|2|了解です。|りょうかい です|Geht klar.|Nicht gegenüber Vorgesetzten oder Kunden.
びっくりした|びっくり した|hab ich mich erschreckt|2|ああ、びっくりした。|ああ びっくり した|Puh, hab ich mich erschreckt.
最高|さいこう|das Beste, großartig|1|冬のキャンプは最高だ。|ふゆ の キャンプ は さいこう だ|Camping im Winter ist das Größte.
おっさん|おっさん|alter Kerl, Typ mittleren Alters|3|俺はもうおっさんだよ。|おれ は もう おっさん だ よ|Ich bin doch schon ein alter Sack.|Über andere gesagt unhöflich.
`},
{id:'schild',k:'札',name:'Schilder lesen',src:'Kanji, die dir täglich begegnen',c:'teal',w:`
入口|いりぐち|Eingang|1
出口|でぐち|Ausgang|1
非常口|ひじょうぐち|Notausgang|2
押|おす|drücken|1||||Auf Türen und Knöpfen, auch 押す.
引|ひく|ziehen|1||||Auf Türen, auch 引く.
男|おとこ|Mann, Herren|1
女|おんな|Frau, Damen|1
お手洗い|おてあらい|Toilette|1
多目的トイレ|たもくてきトイレ|barrierefreie Toilette für alle|2||||Einzelraum, geschlechtsneutral. Neuere Schilder: バリアフリートイレ.
営業中|えいぎょうちゅう|geöffnet|1
準備中|じゅんびちゅう|noch geschlossen (in Vorbereitung)|2
定休日|ていきゅうび|Ruhetag|2
満席|まんせき|voll besetzt|2
券売機|けんばいき|Ticketautomat (Bahn, Ramen-Lokal)|2
食べ放題|たべほうだい|All you can eat|2||||Getränke: 飲み放題 (nomihoudai).
税込|ぜいこみ|inklusive Steuer|2||||Gegenteil: 税抜 (zeinuki).
現金のみ|げんきん のみ|nur Barzahlung|2
無料|むりょう|kostenlos|1
有料|ゆうりょう|kostenpflichtig|2
立入禁止|たちいりきんし|Betreten verboten|2
注意|ちゅうい|Achtung|1
危険|きけん|Gefahr|2
故障中|こしょうちゅう|außer Betrieb|3
土足厳禁|どそくげんきん|Schuhe ausziehen! (Straßenschuhe verboten)|3
改札|かいさつ|Ticketsperre|2
北口|きたぐち|Nordausgang|1||||Ebenso: 南口 (minamiguchi) Süd, 東口 (higashiguchi) Ost, 西口 (nishiguchi) West.
指定席|していせき|reservierter Sitzplatz|2
自由席|じゆうせき|freie Platzwahl|2
大人|おとな|Erwachsene|1
`},
{id:'navi',k:'道',name:'Navigation und Autofahren',src:'Begriffe aus Navi-Apps, Ansagen und von Straßenschildern',c:'plum',w:`
目的地|もくてきち|Ziel|1|目的地に到着しました。|もくてきち に とうちゃく しました|Sie haben das Ziel erreicht.
現在地|げんざいち|aktueller Standort|1|現在地から出発します。|げんざいち から しゅっぱつ します|Start am aktuellen Standort.
経由地|けいゆち|Zwischenziel|2|経由地を追加します。|けいゆち を ついか します|Zwischenziel hinzufügen.
検索|けんさく|Suche|1|目的地を検索します。|もくてきち を けんさく します|Ziel suchen.
ルート|ルート|Route|1|別のルートを探しています。|べつ の ルート を さがしています|Eine andere Route wird gesucht.
案内開始|あんないかいし|Navigation starten|2|案内を開始します。|あんない を かいし します|Die Navigation wird gestartet.
到着予定時刻|とうちゃくよていじこく|voraussichtliche Ankunftszeit|3|到着予定時刻は三時です。|とうちゃくよていじこく は さんじ です|Die voraussichtliche Ankunft ist um drei Uhr.
右折|うせつ|rechts abbiegen|1|次の信号を右折です。|つぎ の しんごう を うせつ です|An der nächsten Ampel rechts abbiegen.
左折|させつ|links abbiegen|1|次の交差点を左折です。|つぎ の こうさてん を させつ です|An der nächsten Kreuzung links abbiegen.
直進|ちょくしん|geradeaus fahren|2|しばらく直進です。|しばらく ちょくしん です|Eine Weile geradeaus.
右方向|みぎほうこう|rechts halten, nach rechts|1|およそ三百メートル先、右方向です。|およそ さんびゃく メートル さき みぎほうこう です|In etwa 300 Metern rechts.|Typische Ansage. Links: 左方向 (hidarihoukou).
この先|この さき|voraus, im weiteren Verlauf|2|この先、渋滞しています。|この さき じゅうたい しています|Voraus ist Stau.
信号|しんごう|Ampel|1|信号が赤です。|しんごう が あか です|Die Ampel ist rot.
交差点|こうさてん|Kreuzung|2|交差点で止まってください。|こうさてん で とまって ください|Halten Sie bitte an der Kreuzung.
渋滞|じゅうたい|Stau|2|渋滞で遅れます。|じゅうたい で おくれます|Ich verspäte mich wegen Stau.
事故|じこ|Unfall|2|この先で事故がありました。|この さき で じこ が ありました|Voraus gab es einen Unfall.
工事中|こうじちゅう|Bauarbeiten|2|この道は工事中です。|この みち は こうじちゅう です|Auf dieser Straße wird gebaut.
通行止め|つうこうどめ|gesperrt|2|冬は通行止めです。|ふゆ は つうこうどめ です|Im Winter ist die Straße gesperrt.|Bei Bergstraßen im Winter häufig.
一方通行|いっぽうつうこう|Einbahnstraße|2|ここは一方通行です。|ここ は いっぽうつうこう です|Das hier ist eine Einbahnstraße.
止まれ|とまれ|Stopp|1|||| Das Stoppschild ist ein rotes Dreieck mit der Spitze nach unten.
徐行|じょこう|Schritttempo|3|この先、徐行してください。|この さき じょこう して ください|Bitte fahren Sie ab hier langsam.
高速道路|こうそくどうろ|Autobahn|2|高速道路を使いますか。|こうそくどうろ を つかいます か|Möchten Sie die Autobahn benutzen?
有料道路|ゆうりょうどうろ|Mautstraße|2|有料道路を避けます。|ゆうりょうどうろ を さけます|Mautstraßen vermeiden.
料金所|りょうきんじょ|Mautstelle|3|料金所で止まってください。|りょうきんじょ で とまって ください|Halten Sie an der Mautstelle an.|Die Spur „ETC“ ist nur für Autos mit ETC-Karte, „一般“ (ippan) für alle anderen.
合流|ごうりゅう|Einfädeln|3|この先、合流があります。|この さき ごうりゅう が あります|Voraus fädelt Verkehr ein.
車線|しゃせん|Fahrspur|3|右の車線を走ってください。|みぎ の しゃせん を はしって ください|Fahren Sie auf der rechten Spur.
速度取締り|そくどとりしまり|Geschwindigkeitskontrolle|3|この先、速度取締りに注意。|この さき そくどとりしまり に ちゅうい|Achtung, voraus Geschwindigkeitskontrolle.
駐車場|ちゅうしゃじょう|Parkplatz|1|駐車場はありますか。|ちゅうしゃじょう は あります か|Gibt es einen Parkplatz?
満車|まんしゃ|Parkplatz voll|2|駐車場は満車です。|ちゅうしゃじょう は まんしゃ です|Der Parkplatz ist voll.|Gegenteil: 空車 (kuusha), freie Plätze.
道の駅|みちのえき|Raststätte mit regionalen Produkten|2|道の駅で休みましょう。|みちのえき で やすみましょう|Machen wir an der Raststätte Pause.
`},
{id:'lgbtq',k:'虹',name:'LGBTQ+ und Szene',src:'Identität, Gespräche und Ausgehen, etwa in Shinjuku Ni-chome',c:'red',w:`
ゲイ|ゲイ|schwul|1|僕はゲイです。|ぼく は ゲイ です|Ich bin schwul.|Neutral und üblich als Selbstbezeichnung.
レズビアン|レズビアン|lesbisch, Lesbe|1|私はレズビアンです。|わたし は レズビアン です|Ich bin lesbisch.|In der Szene auch ビアン (bian).
バイセクシュアル|バイセクシュアル|bisexuell|1|私はバイセクシュアルです。|わたし は バイセクシュアル です|Ich bin bisexuell.|Kurzform: バイ (bai).
トランスジェンダー|トランスジェンダー|transgeschlechtlich|1|友達はトランスジェンダーです。|ともだち は トランスジェンダー です|Jemand aus meinem Freundeskreis ist trans.|Nur mit Einverständnis der Person erzählen.
ノンバイナリー|ノンバイナリー|nichtbinär|2|私はノンバイナリーです。|わたし は ノンバイナリー です|Ich bin nichtbinär.|In Japan verbreitet ist auch Xジェンダー (ekkusu jendaa).
クィア|クィア|queer|2|クィア映画が好きです。|クィア えいが が すき です|Ich mag queere Filme.
アライ|アライ|Ally, unterstützende Person|2|私はアライです。|わたし は アライ です|Ich bin Ally.
当事者|とうじしゃ|selbst betroffene, zugehörige Person|3|当事者の声を聞きましょう。|とうじしゃ の こえ を ききましょう|Hören wir denen zu, die es selbst betrifft.|Häufig für Menschen, die selbst LGBTQ+ sind.
ノンケ|ノンケ|hetero (Szenewort)|3|彼はノンケだよ。|かれ は ノンケ だ よ|Er ist hetero.
恋人|こいびと|Partner oder Partnerin (geschlechtsneutral)|1|恋人はいますか。|こいびと は います か|Bist du in einer Beziehung?
パートナー|パートナー|Lebenspartner, Lebenspartnerin|1|こちらは私のパートナーです。|こちら は わたし の パートナー です|Das ist mein Partner / meine Partnerin.
彼氏|かれし|fester Freund|1|彼氏と日本に来ました。|かれし と にほん に きました|Ich bin mit meinem Freund nach Japan gekommen.
彼女|かのじょ|feste Freundin; sie|1|彼女と旅行しています。|かのじょ と りょこう しています|Ich reise mit meiner Freundin.
カミングアウト|カミングアウト|Coming-out|2|家族にカミングアウトしました。|かぞく に カミングアウト しました|Ich habe mich vor meiner Familie geoutet.
アウティング|アウティング|Fremdouting|3|アウティングはやめてください。|アウティング は やめて ください|Bitte outet niemanden gegen den eigenen Willen.
同性婚|どうせいこん|gleichgeschlechtliche Ehe|2|ドイツでは同性婚ができます。|ドイツ で は どうせいこん が できます|In Deutschland gibt es die Ehe für alle.
パートナーシップ制度|パートナーシップせいど|kommunale Partnerschaftsurkunde|3|この町にはパートナーシップ制度があります。|この まち に は パートナーシップせいど が あります|In dieser Stadt gibt es eine Partnerschaftsregelung.|Von Gemeinden und Präfekturen, rechtlich keine Ehe.
二丁目|にちょうめ|Ni-chome, queeres Viertel in Shinjuku|1|今夜、二丁目で飲みませんか。|こんや にちょうめ で のみません か|Wollen wir heute Abend in Ni-chome etwas trinken?
ゲイバー|ゲイバー|Gaybar|1|おすすめのゲイバーはありますか。|おすすめ の ゲイバー は あります か|Können Sie eine Gaybar empfehlen?
ミックスバー|ミックスバー|Bar für alle Geschlechter und Orientierungen|2|ここはミックスバーです。|ここ は ミックスバー です|Das ist eine gemischte Bar.
会員制|かいいんせい|nur für Mitglieder|3|すみません、会員制です。|すみません かいいんせい です|Entschuldigung, nur für Mitglieder.|Manche kleine Bars lassen so nur Stammgäste ein.
男性のみ|だんせい のみ|nur für Männer|2|ここは男性のみです。|ここ は だんせい のみ です|Hier haben nur Männer Zutritt.|Für Frauen: 女性のみ (josei nomi).
チャージ|チャージ|Grundgebühr in einer Bar|2|チャージはいくらですか。|チャージ は いくら です か|Wie hoch ist die Grundgebühr?|In kleinen Bars üblich, oft mit kleinem Snack (お通し, otooshi).
ママ|ママ|Chefin oder Chef einer Bar|2|ママ、もう一杯ください。|ママ もう いっぱい ください|Mama, noch einen Drink bitte.|In Gaybars auch für Männer.
乾杯|かんぱい|Prost|1|みんなで乾杯！|みんな で かんぱい|Alle zusammen: Prost!
タイプ|タイプ|der Typ, auf den man steht|2|どんな人がタイプですか。|どんな ひと が タイプ です か|Auf was für Leute stehst du?
タチ|タチ|Top, aktiver Part (Szenewort)|3|||| Gegenstück: ウケ (uke) oder ネコ (neko), für beides: リバ (riba). Nur in passender Runde.
ハッテン場|ハッテンば|Cruising-Ort (Szenewort)|3|||| Begegnet dir in Szeneführern und Foren.
ホモ|ホモ|abwertend für schwul|3|||| Nur zum Verstehen: Ebenso verletzend sind レズ (rezu) und オカマ (okama). Selbst nicht benutzen.
プライドパレード|プライドパレード|Pride-Parade|1|プライドパレードはいつですか。|プライドパレード は いつ です か|Wann ist die Pride-Parade?
観光客|かんこうきゃく|Tourist|2|観光客でも入れますか。|かんこうきゃく でも はいれます か|Dürfen auch Touristen hinein?|Vor kleinen Bars eine gute erste Frage.
`}
];

// Redewendungen: Japanisch | Lesung | Deutsch | Stufe | Hinweis
const PHRASES = [
['Grundlagen',`
すみません。|すみません|Entschuldigung. / Hallo? (um jemanden anzusprechen)|1
ありがとうございます。|ありがとう ございます|Vielen Dank.|1
お願いします。|おねがいします|Bitte. (wenn man etwas möchte)|1
日本語は少しだけ話せます。|にほんご は すこし だけ はなせます|Ich spreche nur ein bisschen Japanisch.|1
もう一度お願いします。|もう いちど おねがいします|Noch einmal, bitte.|1
ゆっくり話してください。|ゆっくり はなして ください|Sprechen Sie bitte langsam.|1
英語が話せますか。|えいご が はなせます か|Sprechen Sie Englisch?|1
ここに書いてください。|ここ に かいて ください|Schreiben Sie es bitte hier auf.|2
ドイツから来ました。|ドイツ から きました|Ich komme aus Deutschland.|1`],
['Bahn und Bus',`
この電車は新宿に止まりますか。|この でんしゃ は しんじゅく に とまります か|Hält dieser Zug in Shinjuku?|1
何番線ですか。|なんばんせん です か|Welches Gleis ist es?|1
京都まで大人三枚お願いします。|きょうと まで おとな さんまい おねがいします|Dreimal Erwachsene bis Kyoto, bitte.|2
どこで乗り換えますか。|どこ で のりかえます か|Wo muss ich umsteigen?|2
Suicaにチャージしたいです。|スイカ に チャージ したい です|Ich möchte meine Suica-Karte aufladen.|2
荷物を預けたいです。|にもつ を あずけたい です|Ich möchte Gepäck aufgeben.|2`],
['Restaurant',`
三人です。|さんにん です|Wir sind zu dritt.|1
おすすめは何ですか。|おすすめ は なん です か|Was empfehlen Sie?|1
これをください。|これ を ください|Das hier, bitte.|1
これは何が入っていますか。|これ は なに が はいっています か|Was ist da drin?|2
肉は食べられません。|にく は たべられません|Ich esse kein Fleisch. / Ich vertrage kein Fleisch.|2
アレルギーがあります。|アレルギー が あります|Ich habe eine Allergie.|1|Davor das Lebensmittel nennen: 卵 (tamago) Ei, 乳製品 (nyuuseihin) Milchprodukte, 小麦 (komugi) Weizen.
お会計お願いします。|おかいけい おねがいします|Die Rechnung, bitte.|1
別々に払えますか。|べつべつ に はらえます か|Können wir getrennt zahlen?|2`],
['Konbini und Einkaufen',`
いくらですか。|いくら です か|Wie viel kostet das?|1
カードで払えますか。|カード で はらえます か|Kann ich mit Karte zahlen?|1
温めてください。|あたためて ください|Bitte aufwärmen.|1|Die Frage an der Kasse: 温めますか (atatamemasu ka).
袋をお願いします。|ふくろ を おねがいします|Eine Tüte, bitte.|1
免税になりますか。|めんぜい に なります か|Geht das steuerfrei?|2
もっと大きいサイズはありますか。|もっと おおきい サイズ は あります か|Haben Sie das größer?|2`],
['Unterkunft',`
予約したミュラーです。|よやく した ミュラー です|Ich habe auf den Namen Müller reserviert.|1|Setze statt ミュラー (myuraa) deinen eigenen Namen ein.
チェックインをお願いします。|チェックイン を おねがいします|Ich möchte einchecken.|1
朝食は何時からですか。|ちょうしょく は なんじ から です か|Ab wann gibt es Frühstück?|2
荷物を預かってもらえますか。|にもつ を あずかって もらえます か|Können Sie mein Gepäck aufbewahren?|2
ダブルベッドの部屋をお願いします。|ダブルベッド の へや を おねがいします|Ein Zimmer mit Doppelbett, bitte.|2
Wi-Fiのパスワードは何ですか。|ワイファイ の パスワード は なん です か|Wie lautet das WLAN-Passwort?|1`],
['Campingplatz',`
今夜、テントを張れますか。|こんや テント を はれます か|Kann ich heute Nacht hier ein Zelt aufstellen?|2
薪を売っていますか。|まき を うっています か|Verkaufen Sie Brennholz?|2
焚き火をしてもいいですか。|たきび を して も いい です か|Darf man hier Lagerfeuer machen?|2
シャワーはありますか。|シャワー は あります か|Gibt es eine Dusche?|1
ゴミはどこに捨てますか。|ゴミ は どこ に すてます か|Wo entsorgt man den Müll?|2
車はどこに止めますか。|くるま は どこ に とめます か|Wo stellt man das Auto ab?|2`],
['Onsen',`
タオルを借りられますか。|タオル を かりられます か|Kann ich ein Handtuch ausleihen?|2
タトゥーがあっても入れますか。|タトゥー が あって も はいれます か|Darf ich mit Tattoo hinein?|2|In vielen Bädern sind Tattoos nicht erlaubt.
貸切風呂はありますか。|かしきりぶろ は あります か|Gibt es ein privates Bad zum Reservieren?|2|Praktisch für Paare, bei Tattoos oder wenn dir getrennte Bereiche nicht passen.
女湯はどちらですか。|おんなゆ は どちら です か|Wo ist das Damenbad?|2|Herrenbad: 男湯 (otokoyu).`],
['Auto und Tanken',`
レンタカーを予約しました。|レンタカー を よやく しました|Ich habe einen Mietwagen reserviert.|2
レギュラー満タンでお願いします。|レギュラー まんタン で おねがいします|Einmal volltanken mit Normalbenzin, bitte.|2|Am Automaten: レギュラー Normal, ハイオク Super, 軽油 (keiyu) Diesel. Achtung: 軽油 ist nicht für kei-Autos.
ETCカードを借りられますか。|イーティーシー カード を かりられます か|Kann ich eine ETC-Karte ausleihen?|2
ここに駐車してもいいですか。|ここ に ちゅうしゃ して も いい です か|Darf ich hier parken?|2`],
['Notfall',`
助けてください！|たすけて ください|Helfen Sie mir bitte!|1
救急車を呼んでください。|きゅうきゅうしゃ を よんで ください|Rufen Sie bitte einen Krankenwagen.|1|Notruf in Japan: 119 für Rettung und Feuerwehr, 110 für die Polizei.
警察を呼んでください。|けいさつ を よんで ください|Rufen Sie bitte die Polizei.|1
ここが痛いです。|ここ が いたい です|Hier tut es weh.|1
病院に行きたいです。|びょういん に いきたい です|Ich möchte ins Krankenhaus.|1
パスポートをなくしました。|パスポート を なくしました|Ich habe meinen Reisepass verloren.|2`]
];
DECKS.push({id:'satz',k:'言',name:'Sätze für die Reise',src:'Bahn, Restaurant, Unterkunft, Onsen, Notfall',c:'teal'});

const CARDS = [];
for (const d of DECKS) if (d.w) for (const l of d.w.trim().split('\n')) {
  const [jp, kana, de, lv, s, sk, sd, note] = l.split('|').map(x => x.trim());
  CARDS.push({id: d.id + ':' + jp, deck: d.id, jp, kana, de, lv: +lv, s, sk, sd, note});
}
for (const [group, t] of PHRASES) for (const l of t.trim().split('\n')) {
  const [jp, kana, de, lv, note] = l.split('|').map(x => x.trim());
  CARDS.push({id: 'satz:' + jp, deck: 'satz', group, jp, kana, de, lv: +lv, note});
}

// Kana -> Rōmaji, nah an der Kana-Schreibung (とうきょう = toukyou)
const KANA_ROWS = [
 ['a','あいうえお','a i u e o'],['ka','かきくけこ','ka ki ku ke ko'],['sa','さしすせそ','sa shi su se so'],
 ['ta','たちつてと','ta chi tsu te to'],['na','なにぬねの','na ni nu ne no'],['ha','はひふへほ','ha hi fu he ho'],
 ['ma','まみむめも','ma mi mu me mo'],['ya','やゆよ','ya yu yo'],['ra','らりるれろ','ra ri ru re ro'],['wa','わをん','wa o n'],
 ['ga','がぎぐげご','ga gi gu ge go'],['za','ざじずぜぞ','za ji zu ze zo'],['da','だぢづでど','da ji zu de do'],
 ['ba','ばびぶべぼ','ba bi bu be bo'],['pa','ぱぴぷぺぽ','pa pi pu pe po']];
const ROM = {};
for (const [, k, r] of KANA_ROWS) [...k].forEach((c, i) => ROM[c] = r.split(' ')[i]);
const toHira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96));
const toKata = s => s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 96));
const COMBO = {ふぁ:'fa',ふぃ:'fi',ふぇ:'fe',ふぉ:'fo',てぃ:'ti',でぃ:'di',とぅ:'tu',うぃ:'wi',うぇ:'we',うぉ:'wo',くぃ:'kwi',しぇ:'she',じぇ:'je',ちぇ:'che'};
function romaji(kana) {
  return kana.split(' ').map(t => {
    if (t === 'は') return 'wa'; if (t === 'へ') return 'e'; if (t === 'を') return 'o';
    const h = toHira(t); let o = '', dbl = false;
    for (let i = 0; i < h.length; i++) {
      const c = h[i], n = h[i + 1]; let r;
      if (c === 'っ') { dbl = true; continue; }
      if (c === 'ー') { o += o.slice(-1); continue; }
      if (COMBO[c + n]) { r = COMBO[c + n]; i++; }
      else if (n && 'ゃゅょ'.includes(n)) { const b = ROM[c].slice(0, -1), v = {ゃ:'a',ゅ:'u',ょ:'o'}[n]; r = (/^(sh|ch|j)$/.test(b) ? b : b + 'y') + v; i++; }
      else r = ROM[c] ?? c;
      if (c === 'ん' && n && /^[aiueoy]/.test(ROM[n] || '')) r = "n'";
      if (dbl) { r = (r.startsWith('ch') ? 't' : r[0]) + r; dbl = false; }
      o += r;
    }
    return o;
  }).join(' ');
}
