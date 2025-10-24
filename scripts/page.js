//=========================================
// File name: page_NNNNN.js
//-----------------------------------------
// Project : QuizFaber 4.1.9
// Licence : GNU General Public License v3.0
// Author  : Luca Galli
// Email   : info@quizfaber.com
//-----------------------------------------
// Script for NNNNN-th question
//=========================================

var allInitQuestionFunctions = new Array (
    InitQuestion1,
    InitQuestion2,
    InitQuestion3,
    InitQuestion4,
    InitQuestion5,
);



$(document).ready(function ()
{
	const questionIndex = 0;
	const questionTime = 0;

	PageLoad(questionIndex, questionTime);

	
});

$(window).on("beforeunload", function ()
{
	PageUnload();
	window.scrollTo(0, 0);
});

$(window).on("scroll", function ()
{
	PageOnScroll();
});


/* Code generated function */
function InitQuestion1()
{
    const type = QMAKE_OPENANS;
    const questionIndex = 0;
    var weight = DecodeNumber('H+YSb2EHX44=', 737, 0, 99999);
    var numOfAnswers = 0;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('H+YSb2EHX44=', 737, -1000, 1000),DecodeDecimal('sHa+MtXQm9c=', 737, -1000, 1000),DecodeDecimal('sHa+MtXQm9c=', 737, -1000, 1000));
    question.num = 1;
    question.answers.length = 0;
    question.shortTextQuestion = "Pnonetics";
    var comment = $('#comment' + questionIndex).val();
    var answer = new Answer(0,0,1,0,comment);
    question.answers.push(answer);
    return question;

}
/* Code generated function */
function InitQuestion2()
{
    var choice, valuation;
    const type = QMAKE_FILLGAP;
    const questionIndex = 1;
    var weight = DecodeNumber('1PDFLvbziBY=', 584, 0, 99999);
    var numOfAnswers = 10;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('dCLVw8KRNsQ=', 584, -1000, 1000),DecodeDecimal('BBi0UoKmENw=', 584, -1000, 1000),DecodeDecimal('BBi0UoKmENw=', 584, -1000, 1000));
    question.num = 2;
    question.answers.length = 0;
    question.shortTextQuestion = "Questions";
    question.noChoice = false;
    choice = $('#idGap2_0').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('2oiPnNpMkaGR8gjnBeGGCqPBnfB/K3TGd36MSFwcK+UycjlMpnaw808hKfpnQfedyXtpZ0ZCSRgOGjbstPrcOwn7kBZRj2DaHMGnbML8whV/ZxA3uXd1z7PkPr9wAxXlWq5492QMvq9QkDdhE2AQXdJSlOb0jDBsmfbkIg=='));
    var answer0 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer0);
    choice = $('#idGap2_1').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('2oiPnNpMkaGR8gjnBeGGCqPBnfB/K3TGd36MSFwcK+UycjlMpnaw808hKfpnQfedyXtpZ0ZCSRgOGjbstPrcOwn7kBZRj2DaHMGnbML8whV/ZxA3uXd1z7PkPr9wAxXlWq5492QMvq9QkDdhE2AQXdJSlOb0jDBsmfbkIg=='));
    var answer1 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer1);
    choice = $('#idGap2_2').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('2oiPnNpMkaGR8gjnBeGGCqPBnfB/K3TGd36MSFwcK+UycjlMpnaw808hKfpnQfedyXtpZ0ZCSRgOGjbstPrcOwn7kBZRj2DaHMGnbML8whV/ZxA3uXd1z7PkPr9wAxXlWq5492QMvq9QkDdhE2AQXdJSlOb0jDBsmfbkIg=='));
    var answer2 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer2);
    choice = $('#idGap2_3').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('2oiPnNpMkaGR8gjnBeGGCqPBnfB/K3TGd36MSFwcK+UycjlMpnaw808hKfpnQfedyXtpZ0ZCSRgOGjbstPrcOwn7kBZRj2DaHMGnbML8whV/ZxA3uXd1z7PkPr9wAxXlWq5492QMvq9QkDdhE2AQXdJSlOb0jDBsmfbkIg=='));
    var answer3 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer3);
    choice = $('#idGap2_4').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('2oiPnNpMkaGR8gjnBeGGCqPBnfB/K3TGd36MSFwcK+UycjlMpnaw808hKfpnQfedyXtpZ0ZCSRgOGjbstPrcOwn7kBZRj2DaHMGnbML8whV/ZxA3uXd1z7PkPr9wAxXlWq5492QMvq9QkDdhE2AQXdJSlOb0jDBsmfbkIg=='));
    var answer4 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer4);
    choice = $('#idGap2_5').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('2oiPnNpMkaGR8gjnBeGGCqPBnfB/K3TGd36MSFwcK+UycjlMpnaw808hKfpnQfedyXtpZ0ZCSRgOGjbstPrcOwn7kBZRj2DaHMGnbML8whV/ZxA3uXd1z7PkPr9wAxXlWq5492QMvq9QkDdhE2AQXdJSlOb0jDBsmfbkIg=='));
    var answer5 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer5);
    choice = $('#idGap2_6').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('2oiPnNpMkaGR8gjnBeGGCqPBnfB/K3TGd36MSFwcK+UycjlMpnaw808hKfpnQfedyXtpZ0ZCSRgOGjbstPrcOwn7kBZRj2DaHMGnbML8whV/ZxA3uXd1z7PkPr9wAxXlWq5492QMvq9QkDdhE2AQXdJSlOb0jDBsmfbkIg=='));
    var answer6 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer6);
    choice = $('#idGap2_7').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('2oiPnNpMkaGR8gjnBeGGCqPBnfB/K3TGd36MSFwcK+UycjlMpnaw808hKfpnQfedyXtpZ0ZCSRgOGjbstPrcOwn7kBZRj2DaHMGnbML8whV/ZxA3uXd1z7PkPr9wAxXlWq5492QMvq9QkDdhE2AQXdJSlOb0jDBsmfbkIg=='));
    var answer7 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer7);
    choice = $('#idGap2_8').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('2oiPnNpMkaGR8gjnBeGGCqPBnfB/K3TGd36MSFwcK+UycjlMpnaw808hKfpnQfedyXtpZ0ZCSRgOGjbstPrcOwn7kBZRj2DaHMGnbML8whV/ZxA3uXd1z7PkPr9wAxXlWq5492QMvq9QkDdhE2AQXdJSlOb0jDBsmfbkIg=='));
    var answer8 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer8);
    choice = $('#idGap2_9').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('2oiPnNpMkaGR8gjnBeGGCqPBnfB/K3TGd36MSFwcK+UycjlMpnaw808hKfpnQfedyXtpZ0ZCSRgOGjbstPrcOwn7kBZRj2DaHMGnbML8whV/ZxA3uXd1z7PkPr9wAxXlWq5492QMvq9QkDdhE2AQXdJSlOb0jDBsmfbkIg=='));
    var answer9 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer9);
    return question;

}
/* Code generated function */
function InitQuestion3()
{
    var choice, valuation;
    const type = QMAKE_FILLGAP;
    const questionIndex = 2;
    var weight = DecodeNumber('4GgyAnY+5J8=', 594, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('4GgyAnY+5J8=', 594, -1000, 1000),DecodeDecimal('OQpmuQVMlpo=', 594, -1000, 1000),DecodeDecimal('OQpmuQVMlpo=', 594, -1000, 1000));
    question.num = 3;
    question.answers.length = 0;
    question.shortTextQuestion = "LISTENING to a radio programme about teens shopping habits and answer the questions.";
    question.noChoice = false;
    choice = $('#idGap3_0').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('wSD+3919cg9VVz7FEW2p3DAV2Wd2XMDEQo4Gxu+VKd6oeKEJ9OuUuXQggsiu9FndY4TuFxFExQ71lfeAb5h2WJOFzmQ='));
    var answer0 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer0);
    choice = $('#idGap3_1').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('wSD+3919cg9VVz7FEW2p3DAV2Wd2XMDEQo4Gxu+VKd6oeKEJ9OuUuXQggsiu9FndY4TuFxFExQ71lfeAb5h2WJOFzmQ='));
    var answer1 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer1);
    choice = $('#idGap3_2').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('wSD+3919cg9VVz7FEW2p3DAV2Wd2XMDEQo4Gxu+VKd6oeKEJ9OuUuXQggsiu9FndY4TuFxFExQ71lfeAb5h2WJOFzmQ='));
    var answer2 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer2);
    choice = $('#idGap3_3').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('wSD+3919cg9VVz7FEW2p3DAV2Wd2XMDEQo4Gxu+VKd6oeKEJ9OuUuXQggsiu9FndY4TuFxFExQ71lfeAb5h2WJOFzmQ='));
    var answer3 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer3);
    return question;

}
/* Code generated function */
function InitQuestion4()
{
    const type = QMAKE_OPENANS;
    const questionIndex = 3;
    var weight = DecodeNumber('QVv8/6MUb6U=', 604, 0, 99999);
    var numOfAnswers = 0;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('QVv8/6MUb6U=', 604, -1000, 1000),DecodeDecimal('dWOjwtJ660Q=', 604, -1000, 1000),DecodeDecimal('dWOjwtJ660Q=', 604, -1000, 1000));
    question.num = 4;
    question.answers.length = 0;
    question.shortTextQuestion = "WRITTEN PRODUCTIONWRITE a paragraph of about 80-100 words about your shopping habits. Use the following prompts and add some ideas of your own.  • Do you prefer buying clothes online or in shops? • Who do you like shopping with, your friends or family? • What are you thinking of buying at the moment? Why?";
    var comment = $('#comment' + questionIndex).val();
    var answer = new Answer(0,0,1,0,comment);
    question.answers.push(answer);
    return question;

}
/* Code generated function */
function InitQuestion5()
{
    const type = QMAKE_OPENANS;
    const questionIndex = 4;
    var weight = DecodeNumber('xrRWY0Jwht4=', 614, 0, 99999);
    var numOfAnswers = 0;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('xrRWY0Jwht4=', 614, -1000, 1000),DecodeDecimal('O8Fnk8bH1so=', 614, -1000, 1000),DecodeDecimal('O8Fnk8bH1so=', 614, -1000, 1000));
    question.num = 5;
    question.answers.length = 0;
    question.shortTextQuestion = "WRITE a paragraph of about 80-100 words about your typical weekend. Use the following prompts and add some ideas of your own. • What do you usually do? • Do you have a lie-in? • What activities do you like doing and who do you spend time with?";
    var comment = $('#comment' + questionIndex).val();
    var answer = new Answer(0,0,1,0,comment);
    question.answers.push(answer);
    return question;

}


/* Code generated function */
function ClearQuestion1()
{
    const questionIndex = 0;
    ClearOpenAns(questionIndex);

}
/* Code generated function */
function ClearQuestion2()
{
    ClearFillTheGap(2,0);
    ClearFillTheGap(2,1);
    ClearFillTheGap(2,2);
    ClearFillTheGap(2,3);
    ClearFillTheGap(2,4);
    ClearFillTheGap(2,5);
    ClearFillTheGap(2,6);
    ClearFillTheGap(2,7);
    ClearFillTheGap(2,8);
    ClearFillTheGap(2,9);

}
/* Code generated function */
function ClearQuestion3()
{
    ClearFillTheGap(3,0);
    ClearFillTheGap(3,1);
    ClearFillTheGap(3,2);
    ClearFillTheGap(3,3);

}
/* Code generated function */
function ClearQuestion4()
{
    const questionIndex = 3;
    ClearOpenAns(questionIndex);

}
/* Code generated function */
function ClearQuestion5()
{
    const questionIndex = 4;
    ClearOpenAns(questionIndex);

}






