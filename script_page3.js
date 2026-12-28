const divs = document.querySelectorAll("main div:not(#div0)");
let courant = -1;

const question1 =
{   text : "a stranger slipped and hurt themselves really bad in front of you, what do you do ",
    reponses : [{text : "be really worried, offer to carry the person to the nearest hospital",
                    oc_point : {ming : 1, andy : 1}},
                {text : "visibly holding a laugh, offer a shaking hand", 
                    oc_point : {olympe : 1, isaac : 1, emilia : 1, iris : 1,arvin :1}},
                {text : "laugh uncontrollably,  watch them struggle while livestreaming them", 
                    oc_point : {kyo : 1, yun : 1}},
                {text : "act like you didn't see anything, dont want to embarrass them further", 
                    oc_point : {aslaan : 1, victor : 1}},
                {text : "get the ick from the person, avoid eyes contact", 
                    oc_point : {izumi : 1, magna : 1}},
                {text : "no big deal, ask if they are okay, help them if needed", 
                    oc_point : {yasu : 1, magna : 1}},
                {text : "'“kids nowadays cant even walk straight”'", 
                    oc_point : {edmond : 1}},
    ]
    
}
const question2 = 
{   text : "Your friend got accidentally pregnant, and apparently, you're the father! Congrats! ",
    reponses : [{text : "I’m a virgin…",
                    oc_point : {isaac : 1, yasu : 1, arvin : 1, victor : 1}},
                {text : "Whoopsies !",
                    oc_point : {izumi : 1, iris : 1}},
                {text : "I will take full responsibility and be an amazing father to my child.",
                    oc_point : {ming : 1, andy : 1, yasu : 1,olympe : 1}},
                {text : "Ah hell nah gonna get the milk",
                    oc_point : {kyo : 1}},
                {text : "WE’RE GONNA MAKE IT WORK ! DONT PANIC ARGHHH !!!!!",
                    oc_point : {emilia : 1, aslaan : 1}},
                {text : "ah good now i have to pay child support.. u sure u keeping it ?",
                    oc_point : {edmond : 1}}
                
    ]
};
const question3 =
{   text : "seasons",
    reponses : [{text : "Winter",
                    oc_point : {izumi : 1,yasu : 1,edmond : 1}},
                {text : "Spring",
                    oc_point : {aslaan : 1,olympe : 1}},
                {text : "autumn",
                    oc_point : {andy : 1,ming : 1,victor : 1}},
                {text : "Summer",
                    oc_point : {isaac : 1,arvin : 1,emilia : 1,iris : 1}},

    ]
};
const question4 =
{ 

};
const user_points =
{
    aslaan : 0,
    isaac : 0,
    izumi : 0,
    olympe : 0,
    andy : 0,
    ming : 0,
    victor : 0,
    edmond : 0,
    yasu : 0,
    arvin : 0,
    iris : 0,
    emilia : 0,
    thomas : 0,
    magna : 0,
    sam : 0,
    liam : 0,
    boss : 0,
    kyo : 0,
    leo : 0,
    yun : 0,
    myun : 0,
    elin : 0,
}
const questions = [question1,question2,question3,question4]; //add all the questions to this list dont forget
const user_array = [];
const div0 = document.querySelector("#div0");
const btns = document.querySelector("footer");
function start()
{
    div0.classList.add("hide");
    courant=0;
    divs[courant].classList.remove("hide");
    remplirDiv();
    btns.classList.remove("hide");
}
function remplirDiv()
{   
    divs[courant].querySelector("p").textContent = questions[courant].text; //changing the question
    for(const reponse of questions[courant].reponses)
    {   
        const radio = document.createElement("input");
        radio.setAttribute("type","radio");
        radio.setAttribute("name","reps");
        const rep = document.createElement("label");
        rep.textContent = reponse.text;

        divs[courant].append(radio,rep,document.createElement("br"));
    
        
    }
    
}
function recolte_reps()
{
    const radio = divs[courant].querySelectorAll("input");
    for(let i = 0; i<radio.length;i++)
    {
        if(radio[i].checked)
        {
            user_array[courant] = i;
        }
    }
    console.log(user_array);
}

function calcul_final()
{   
    for(const point in user_points)
    {
        user_points[point] = 0;
    }
    for(let i = 0; i < user_array.length; i++)
    {   
        for(const oc in questions[i].reponses[user_array[i]].oc_point)
        {
            user_points[oc] += questions[i].reponses[user_array[i]].oc_point[oc];
        }
    }

}

function  suiv()
{  
    recolte_reps();
    calcul_final();
    if(courant < divs.length-1  && divs[courant].querySelector("input:checked"))
    {   
        

        divs[courant].classList.add("hide");
        courant ++;
        divs[courant].classList.remove("hide");
        remplirDiv();
    }
    else if(!(divs[courant].querySelector("input:checked")))
    {
        divs[courant].querySelector(".error").textContent = "please answer before moving on"
    }
}
function preced()
{   if(courant > 0 )
    {
        divs[courant].classList.add("hide");
        courant--;
        divs[courant].classList.remove("hide");
        
    }
}
