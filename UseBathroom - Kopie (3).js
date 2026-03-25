addResponseRegex('(may|May).*bathroom');
addResponseRegex('(may|May).*toilet');
addResponseRegex('(may|May).*pee');

function useBathroomResponse(message) {
    let pauseStroke = pauseStroking();

    sendMessageBasedOnSender('You may use the bathroom %SlaveName% but...');
    sendMessageBasedOnSender(random('Before peeing today I want you %SlaveName% to drink 1 Liter of water',  'Before peeing today I want you %SlaveName% to drink a half Liter of water', 'Before peeing today I want you %SlaveName% to drink 1 Glass of water',
        'Drink 1 Glass of water and You %SlaveName% may not touch %MyYour% cock while peeing', 'Drink 1 Glass of water and You %SlaveName% must Punch your Balls hard once before and after peeing', 'Drink 1 Glass of water and You %SlaveName% aren\'t allowed to peeing starting now before you wait 5 minutes', 'Drink 1 Glass of water and You %SlaveName% aren\'t allowed to peeing starting now before you wait 10 minutes', 'Drink 1 Glass of water and You %SlaveName% aren\'t allowed to peeing starting now before you wait 15 minutes'))

    sendMessageBasedOnSender('Tell me when you have returned');
    waitForDone(10000000);

    sendMessageBasedOnSender('Good %SlaveName% %Wicked%');

    setCurrentSender(SENDER_ASSISTANT);
    setVar(VARIABLE.WEEKLY_TOILET_VISITS, getVar(VARIABLE.WEEKLY_TOILET_VISITS, 0) + 1);
    setVar(VARIABLE.DAILY_TOILET_VISITS, getVar(VARIABLE.DAILY_TOILET_VISITS, 0) + 1);
    setDate(VARIABLE.LAST_TOILET_VISIT);


    sendMessage("Now I need you to be honest with me...");{

        let answer = sendYesOrNoQuestionTimeout("Did you pee as %DomHonorific% command", 10);

        switch(answer) {
            case ANSWER_YES:
                sendMessage("%Good%");
                sendMessage("I know this was rough %SlaveName%");
                sendMessage("But it makes me happy knowing you completed it!");
                changeMeritLow(false);
                break;
            case ANSWER_NO:
                sendMessage("%EmoteSad%");
                changeMeritMedium(true);
                break;
            case ANSWER_TIMEOUT:
                sendMessage("I'm gonna take your silence as a no...");
                changeMeritHigh(true);
                break;
        }

        if(answer !== ANSWER_YES) {
            sendMessage('Since you did not do as I wanted I am gonna have to punish you %Lol%');

            smallPunishment();

            sendMessage('I sincerely hope you learned your lesson and will do better next time');
    }

    resumeStroking(pauseStroke);
}