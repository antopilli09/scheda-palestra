// Dati della dieta di Eat. Train. Repeat: li usano l'app (index.html) e il Worker delle notifiche.
// Dopo DIETA= deve restare JSON valido: virgolette doppie, niente commenti, niente virgole finali.
// LUNCH e DINNER: un giorno per riga, da lunedi a domenica. Ogni alimento: [testo, categoria sostituzioni].
const DIETA={
"SUBS":{
 "cp":["Pasta/riso/farro/orzo/quinoa/cous cous 80 g","Gallette/pane azzimo/wasa 80 g","Pane fresco 100 g","Patate 350 g","Gnocchi 200 g","Piadina 80-100 g"],
 "cc":["Pasta/riso/cereali 40 g","Gallette/wasa/grissini/crostini 40 g","Pane fresco 50 g","Patate 200 g","Legumi cotti 150 g","Mais 150-200 g","Farina/pangrattato 40 g"],
 "pp":["Pollo/tacchino/carne 150 g","2 uova","Pesce 150-200 g","Salmone affumicato 80 g","Tonno al naturale 100 g","Salumi magri 80 g","Ricotta 80 g","Fiocchi di latte 150 g","Mozzarella light 100-125 g","Formaggio stagionato 40 g","Legumi cotti 150 g"],
 "pc":["Pollo/tacchino/carne 200 g","3 uova","Pesce 200-250 g","Salmone affumicato 100 g","Tonno al naturale 150 g","Salumi magri 100 g","Ricotta 100 g","Fiocchi di latte 200 g","Mozzarella light 100-125 g","Formaggio stagionato 50 g"],
 "f":["Olio EVO 10 g","Pesto 15 g","Formaggio grattugiato 20 g","Avocado 40 g"]
},
"LUNCH":[
 [["Pasta 80 g","cp"],["2 uova","pp"],["Carciofi e cipolla","v"],["Pesto 15 g","f"]],
 [["Patate 350 g (alt. farro 80 g)","cp"],["Tonno al naturale 100 g","pp"],["Pomodorini, zucchine, cipolla","v"],["Olio 10 g","f"]],
 [["Pasta 80 g","cp"],["Lenticchie cotte 150 g","pp"],["Minestrone","v"],["Olio 10 g","f"]],
 [["Riso 80 g","cp"],["Salmone affumicato 80 g","pp"],["Rucola","v"],["Avocado 40 g","f"]],
 [["Pasta 80 g","cp"],["Frutti di mare 150-200 g","pp"],["Pomodorini e zucchine","v"],["Olio 10 g","f"]],
 [["Patate 350 g","cp"],["Pollo allo spiedo 1 porzione","pp"],["Insalata","v"],["Olio 10 g","f"]],
 [["Gnocchi 200 g","cp"],["Mozzarella light 100-125 g","pp"],["Zucca","v"],["Olio 10 g","f"]]
],
"DINNER":[
 [["Pane 50 g","cc"],["Carne magra 200 g","pc"],["Insalata","v"],["Olio 10 g","f"]],
 [["Patate 200 g","cc"],["Petto di pollo 200 g","pc"],["Peperoni","v"],["Olio 10 g","f"]],
 [["Pane 50 g","cc"],["Hamburger pollo/tacchino 200 g","pc"],["Broccoli","v"],["Olio 10 g","f"]],
 [["Piselli 150 g","cc"],["Petto pollo/tacchino 200 g","pc"],["Funghi","v"],["Olio 10 g","f"]],
 [["Pane 50 g","cc"],["Carne magra 200 g","pc"],["Rucola, fagiolini, pomodoro","v"],["Olio 10 g","f"]],
 [["Pane 50 g","cc"],["3 uova","pc"],["Spinaci","v"],["Formaggio grattugiato 20 g","f"]],
 [["Patate 200 g","cc"],["Hamburger di manzo 200 g","pc"],["Insalata","v"],["Olio 10 g","f"]]
],
"BA":["2 uova","Avocado 40 g","Philadelphia light 20-25 g","Pane fresco 50 g","Frutta 150-200 g"],
"BB":["Yogurt greco 0% 150 g","Cioccolato bianco 15-20 g","Farina di cocco 10 g","Cereali 30 g","Frutta 150-200 g"],
"SNACK":[
 ["Pane fresco 50 g"],
 ["Salumi magri 40 g"],
 ["Philadelphia light 15-20 g"]
],
"NOTES":["1 pasto libero a settimana (pranzo o cena)","Lo spuntino si può spostare: basta mangiarlo entro fine giornata","Pesare gli alimenti a crudo","Bere 2-2,5 L d'acqua al giorno","Pesata ogni 2 settimane, il venerdì, appena sveglio"]
};
