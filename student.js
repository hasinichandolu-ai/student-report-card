function generateReport(){

    let student={

        name:document.getElementById("name").value,
        roll:document.getElementById("roll").value,
        math:Number(document.getElementById("math").value),
        science:Number(document.getElementById("science").value),
        english:Number(document.getElementById("english").value)

    };

    let total=student.math+student.science+student.english;

    let average=total/3;

    let grade;

    if(average>=90){
        grade="A+";
    }
    else if(average>=80){
        grade="A";
    }
    else if(average>=70){
        grade="B";
    }
    else if(average>=60){
        grade="C";
    }
    else if(average>=50){
        grade="D";
    }
    else{
        grade="Fail";
    }

    document.getElementById("result").innerHTML=
    "<h3>Report Card</h3><br>"+
    "<b>Name :</b> "+student.name+"<br>"+
    "<b>Roll No :</b> "+student.roll+"<br>"+
    "<b>Math :</b> "+student.math+"<br>"+
    "<b>Science :</b> "+student.science+"<br>"+
    "<b>English :</b> "+student.english+"<br><br>"+
    "<b>Total :</b> "+total+"<br>"+
    "<b>Average :</b> "+average.toFixed(2)+"<br>"+
    "<b>Grade :</b> "+grade;

}