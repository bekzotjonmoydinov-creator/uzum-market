



let son =5

switch (son){
    case 1 : console.log("Dushanba"); break
    case 2 : console.log("Seshanba"); break
    case 3 : console.log("Chorshanba"); break
    case 4 : console.log("Payshanba"); break
    case 5 : console.log("Juma"); break
    case 6 : console.log("Shanba"); break
    case 7 : console.log("Yakshanba"); break
    default:console.log("Bunday kun yoq bolam");
    
}

let fasl = "iyul"

switch(fasl){
    case "dekabr":
    case "yanvar":
    case "fevral": console.log("Qish");  break

    case "mart":
    case "aprel":
    case "may": console.log("Bahor"); break
    
    case "iyun":
    case "iyul":
    case "avgust": console.log("Yoz"); break

    case "sentyabr":
    case "oktyabr":
    case "noyabr": console.log("Kuz"); break
}

let baho =5

switch (baho){
    case 1 : console.log("yomon"); break
    case 2 : console.log("qoniqarsiz"); break
    case 3 : console.log("qoniqarli"); break
    case 4 : console.log("yaxshi"); break
    case 5 : console.log("a'lo"); break
    default:console.log("Bunday baho yoq bolam");
}

let oy ="dekabr"
switch (oy){
    case "dekabr" : console.log(31); break
    case "yanvar" : console.log(31); break
    case "fevral" : console.log(28); break
    case "mart" : console.log(31); break
    case "aprel" : console.log(30); break
    case "may" : console.log(31); break
    case "iyun" : console.log(30); break
    case "iyul" : console.log(31); break
    case "avgust" : console.log(31); break
    case "sentyabr" : console.log(30); break
    case "oktyabr" : console.log(31); break
    case "noyabr" : console.log(30); break
    default:console.log("Bunday bolmaydi bolam");
}

let oy1 = 9
switch (oy1){
    case 1 : console.log("yanvar"); break
    case 2 : console.log("fevral"); break
    case 3 : console.log("mart"); break
    case 4 : console.log("aprel"); break
    case 5 : console.log("may"); break
    case 6 : console.log("iyun"); break
    case 7 : console.log("iyul"); break
    case 8 : console.log("avgust"); break
    case 9 : console.log("sentyabr"); break
    case 10 : console.log("oktyabr"); break
    case 11 : console.log("noyabr"); break
    case 12 : console.log("dekabr"); break
}


let array = [ "Html", "Css", "Javascript"]

array.shift()
array.splicex(1,3)
console.log(array);
