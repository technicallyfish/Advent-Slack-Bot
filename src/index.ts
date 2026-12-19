import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say}) => {
       if (event.channel === process.env.CHANNEL_ID) {
        await say(`Welcome <@${event.user}> to the fishbowl.`)
       }
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();

app.message(/calculator/i, async ({ message, say }) => {
    if (
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share' ||
        message.subtype === 'thread_broadcast'
    ) {
        await say (`Hey <@${message.user}>, did I hear you need a calculator?`)
    }
})

app.message(/math/i, async ({ message, say }) => {
    if (
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share' ||
        message.subtype === 'thread_broadcast'
    ) {
        await say (`Math? I love math.`)
    }
})

app.message(/\bcalc\b/i, async ({ message, say }) => {
    if (
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share' ||
        message.subtype === 'thread_broadcast'
    ) {
        await say (`Hey <@${message.user}>, are you talking about me or calculus?`)
    }
})

app.command('/calc', async ({ command, ack, respond }) => {
    await ack()

    const [request, string_a, string_b] = command.text.trim().split(/\s+/);
    const operator = request?.toLowerCase();
    var basic;

    if (string_a?.length === 1 || string_b?.length === 1) {
        basic = true;
    } 
    
    if (basic === true) {
        await respond('Do it yourself that\'s basic addition.');
    } else if (operator === 'add') {
        const a = Number(string_a);
        const b = Number(string_b);

        if (isNaN(a) || isNaN(b)) {
            await respond('Ok fine, but you need to gimme valid numbers (ex. "/calc pls add 1 1"');
            return;
        }

        const sum = a + b;
        await respond(`${a} + ${b} = ${sum}`);

    } else {
        await respond(`No clue what ${command.text} means.`)
    }
})