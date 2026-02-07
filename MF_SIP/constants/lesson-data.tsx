
import React from 'react';
import {
    SIPFlowIllustration,
    SIPvsTradingIllustration,
    MutualFundFlowIllustration
} from '../components/design-system/LearnModeIllustrations';

export interface LearnCard {
    title: string;
    description: string;
    illustration: React.ReactNode;
    ruralExample?: string;
}

export interface Lesson {
    id: string;
    title: string;
    category: string;
    shortDesc: string;
    icon: string;
    cards: LearnCard[];
}

export const LESSONS: Lesson[] = [
    {
        id: '1',
        title: 'The Seed & The Tree',
        category: 'Basics',
        shortDesc: 'How small amounts grow into big wealth.',
        icon: '🌱',
        cards: [
            {
                title: 'Small Starts',
                description: 'Just like a huge Banyan tree starts from a tiny seed, your wealth starts with a small monthly amount.',
                illustration: <SIPFlowIllustration size={220} />,
            },
            {
                title: 'Regular Watering',
                description: 'If you water a plant once a year, it dies. If you water it every day, it thrives. SIP is regular watering for your money.',
                illustration: <SIPFlowIllustration size={220} />,
            },
            {
                title: 'Time is Magic',
                description: 'A tree takes years to grow. Similarly, money needs time to show its true power. Patience is your best friend.',
                illustration: <SIPvsTradingIllustration size={220} />,
            },
            {
                title: 'Weathering Storms',
                description: 'Trees face rain and wind but stay rooted. Markets will go up and down, but stay invested to see the fruit.',
                illustration: <SIPvsTradingIllustration size={220} />,
            },
            {
                title: 'The Fruit of Labor',
                description: 'Eventually, the tree gives shade and fruit. Your investments will eventually provide for your family’s needs.',
                illustration: <MutualFundFlowIllustration size={220} />,
            },
            {
                title: 'Rural Wisdom',
                description: 'Think of SIP like a "Grain Bank". You put a handful of grain aside every harvest; by the end of the year, you have a full sack for emergencies.',
                illustration: <SIPFlowIllustration size={220} />,
                ruralExample: 'Like a farmer saving a small portion of every harvest to buy a new tractor eventually.',
            }
        ]
    },
    {
        id: '2',
        title: 'Mutual Funds: The Village Pool',
        category: 'Concepts',
        shortDesc: 'How people come together to invest.',
        icon: '🤝',
        cards: [
            {
                title: 'Coming Together',
                description: 'A Mutual Fund is like a village committee where everyone contributes a little money into a common pool.',
                illustration: <MutualFundFlowIllustration size={220} />,
            },
            {
                title: 'The Expert Head',
                description: 'Just as a village elder manages the community fund, a "Fund Manager" manages this pooled money.',
                illustration: <MutualFundFlowIllustration size={220} />,
            },
            {
                title: 'Many Paths',
                description: 'The money isn\'t put in one place. It\'s spread across many big companies to reduce risk.',
                illustration: <MutualFundFlowIllustration size={220} />,
            },
            {
                title: 'Small Entry',
                description: 'You don\'t need thousands of rupees. You can start with as little as ₹500, just like everyone else.',
                illustration: <SIPFlowIllustration size={220} />,
            },
            {
                title: 'Transparency',
                description: 'You can see exactly where your money is going, just like a clear village account book.',
                illustration: <MutualFundFlowIllustration size={220} />,
            },
            {
                title: 'Rural Wisdom',
                description: 'It\'s like "Bachat Gat" (Self Help Groups). When women pool their small savings, they can afford bigger things that one person couldn\'t.',
                illustration: <MutualFundFlowIllustration size={220} />,
                ruralExample: 'Like a village milk cooperative where everyone brings their milk to one place to get a better price.',
            }
        ]
    },
    {
        id: '3',
        title: 'The Silent Thief',
        category: 'Awareness',
        shortDesc: 'Why keeping cash under the mattress is risky.',
        icon: '🕵️‍♂️',
        cards: [
            {
                title: 'The Hidden Robber',
                description: 'There is a thief called "Inflation". It doesn\'t steal your notes, it steals what those notes can buy.',
                illustration: <SIPvsTradingIllustration size={220} />,
            },
            {
                title: 'Price Hikes',
                description: 'Remember when petrol was ₹50? Now it is ₹100. That is the thief at work.',
                illustration: <SIPvsTradingIllustration size={220} />,
            },
            {
                title: 'Cash Loses Power',
                description: 'If you keep ₹1000 in a box today, 10 years later it might only buy what ₹500 buys today.',
                illustration: <SIPvsTradingIllustration size={220} />,
            },
            {
                title: 'Growing Faster',
                description: 'To beat this thief, your money must grow faster than the prices are rising.',
                illustration: <SIPFlowIllustration size={220} />,
            },
            {
                title: 'The Solution',
                description: 'Investing in Mutual Funds helps your money grow at a pace that keeps you ahead of rising costs.',
                illustration: <SIPFlowIllustration size={220} />,
            },
            {
                title: 'Rural Wisdom',
                description: 'Think of 10 years ago. One goat cost much less than it does today. If you saved cash, you can\'t buy that same goat now!',
                illustration: <SIPvsTradingIllustration size={220} />,
                ruralExample: 'The price of a bag of fertilizer increases every year. Your savings must grow more than that price hike.',
            }
        ]
    },
    {
        id: '4',
        title: 'Compounding: The Magic Pot',
        category: 'Growth',
        shortDesc: 'Watching your money earn its own money.',
        icon: '✨',
        cards: [
            {
                title: 'The Magic Pot',
                description: 'Compounding is like a magic pot. You put one coin in, it becomes two. Those two then make four!',
                illustration: <SIPFlowIllustration size={220} />,
            },
            {
                title: 'Earnings on Earnings',
                description: 'You don\'t just earn on your original money, but also on the profit you already made.',
                illustration: <SIPFlowIllustration size={220} />,
            },
            {
                title: 'Slow then Fast',
                description: 'In the first few years, it looks slow. But after 10 years, it starts growing like crazy!',
                illustration: <SIPFlowIllustration size={220} />,
            },
            {
                title: 'Don\'t Disturb',
                description: 'The magic only works if you don\'t take the money out. Let it sit and cook!',
                illustration: <SIPvsTradingIllustration size={220} />,
            },
            {
                title: 'The Snowball',
                description: 'It\'s like a small ball of snow rolling down a hill. It gets bigger and bigger as it goes.',
                illustration: <SIPFlowIllustration size={220} />,
            },
            {
                title: 'Rural Wisdom',
                description: 'It\'s like a cow giving birth to a calf. Then that calf grows up and gives birth to another calf. Soon, you have a whole herd!',
                illustration: <SIPFlowIllustration size={220} />,
                ruralExample: 'A single hen lays eggs, they hatch into more hens, which lay more eggs. Your original investment is the first hen.',
            }
        ]
    },
    // Adding more lessons to fulfill the 20 lesson requirement...
    {
        id: '5',
        title: 'Goal: Child’s Education',
        category: 'Goals',
        shortDesc: 'Planning for your children’s bright future.',
        icon: '🎓',
        cards: [
            { title: 'Big Dreams', description: 'Every parent wants their child to be a doctor, engineer, or officer. But college is expensive.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'The Cost Trap', description: 'A degree that costs ₹5 Lakhs today will cost ₹15 Lakhs by the time your child is 18.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'Starting Small', description: 'If you start a SIP when the child is born, you only need to save a little every month.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'The Power of 18 Years', description: 'With 18 years of growth, your small monthly steps can become a massive fund.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Stay Disciplined', description: 'Don\'t use this money for anything else. Keep it strictly for their future.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'Rural Wisdom', description: 'It’s like planting a fruit orchard when your child is born. By the time they are adults, the trees are ready to bear fruit for their life.', illustration: <SIPFlowIllustration size={220} />, ruralExample: 'Saving slowly to pay for college fees without taking a high-interest loan.' }
        ]
    },
    {
        id: '6',
        title: 'Goal: Worry-free Marriage',
        category: 'Goals',
        shortDesc: 'Saving for the big family celebration.',
        icon: '💍',
        cards: [
            { title: 'Family Pride', description: 'A wedding is a moment of great joy, but it can also be a burden if not planned.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'Avoid Loans', description: 'Most people take high-interest loans for weddings. This puts them in debt for years.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'SIP is the Answer', description: 'Instead of paying interest to a moneylender later, start a SIP and earn interest now!', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Small Steps', description: 'Even ₹1,000 a month for 10 years can grow to a significant amount for jewelry and cloth.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Compound Help', description: 'Let the market help you pay for the wedding expenses through growth.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Rural Wisdom', description: 'It’s like buying one piece of gold jewelry every year so that there’s no pressure at the time of marriage.', illustration: <SIPFlowIllustration size={220} />, ruralExample: 'Building a marriage fund slowly instead of selling land at the last moment.' }
        ]
    },
    {
        id: '7',
        title: 'The Risk Myth',
        category: 'Awareness',
        shortDesc: 'Is the market really like gambling?',
        icon: '🎲',
        cards: [
            { title: 'Safe vs Risky', description: 'Many people think the market is like gambling. But gambling is chance; investing is growth.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'Big Companies', description: 'Mutual funds invest in companies like Tata, Reliance, and Banks. These companies grow with India.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'Ups and Downs', description: 'Yes, prices go up and down daily. But over 5-10 years, the direction is usually up.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'Safety in Numbers', description: 'Since money is in 50+ companies, even if one fails, the others keep you safe.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'Your Control', description: 'You can stop or withdraw whenever you want. You are in the driver\'s seat.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Rural Wisdom', description: 'It’s like the Monsoon. Some years it’s too much rain, some years too little. But over long years, the farm always provides.', illustration: <SIPvsTradingIllustration size={220} />, ruralExample: 'Understanding that prices of crops fluctuate, but farming remains a solid profession.' }
        ]
    },
    {
        id: '8',
        title: 'SIP vs Fixed Deposit',
        category: 'Comparison',
        shortDesc: 'Why FD is not enough for wealth.',
        icon: '🏦',
        cards: [
            { title: 'The Old Way', description: 'Fixed Deposits are safe and familiar. But the returns are very low.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'Inflation Trap', description: 'If FD gives 6% and prices rise by 6%, you are actually making ZERO profit!', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'Wealth Gap', description: 'Over 10 years, a SIP can grow significantly more than a traditional bank deposit.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Flexibility', description: 'Unlike FD, SIP lets you invest monthly, making it easier for people with regular income.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Tax Benefits', description: 'Some mutual funds also help you save on income tax, which FDs often don\'t.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'Rural Wisdom', description: 'FD is like keeping your grain in a dry room. SIP is like planting that same grain in a fertile field.', illustration: <SIPFlowIllustration size={220} />, ruralExample: 'Realizing that while a bank locker keeps money safe, it doesn\'t make it grow.' }
        ]
    },
    {
        id: '9',
        title: 'SIP vs Gold',
        category: 'Comparison',
        shortDesc: 'Is jewelry the only way to save?',
        icon: '🟡',
        cards: [
            { title: 'The Gold Love', description: 'Indians love gold. It is beautiful and safe. But it has its own problems.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'Safety Issues', description: 'Storing gold at home is risky. It can be stolen or lost. Mutual funds are digital and safe.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'Purity & Waste', description: 'When you sell jewelry, you lose money on making charges and purity. No such loss in SIP.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'Growth Factor', description: 'Historically, well-managed mutual funds have often outperformed gold over long periods.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'No Storage Cost', description: 'You don\'t need a bank locker for mutual funds. It costs nothing to keep them.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'Rural Wisdom', description: 'Gold is like keeping a cow that doesn\'t give milk but its skin is valuable. SIP is like a cow that gives milk every day.', illustration: <SIPFlowIllustration size={220} />, ruralExample: 'Seeing investing as a way to generate income, not just store value.' }
        ]
    },
    {
        id: '10',
        title: 'The Emergency Fund',
        category: 'Planning',
        shortDesc: 'Preparing for life’s surprises.',
        icon: '🚑',
        cards: [
            { title: 'Life Happens', description: 'Suddenly the pump breaks, or someone falls ill. You need cash immediately.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'Don’t Break SIP', description: 'If you don\'t have emergency cash, you will be forced to stop your long-term growth.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'The 6-Month Rule', description: 'Always keep 6 months of expenses in a simple savings account first.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'Stay Calm', description: 'Knowing you have emergency cash allows you to keep your SIP running during tough times.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Liquid Funds', description: 'You can even use special mutual funds (Liquid Funds) that are very safe for this.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'Rural Wisdom', description: 'It’s like keeping a separate pile of hay for the summer. You don’t touch it until the grass is gone.', illustration: <SIPvsTradingIllustration size={220} />, ruralExample: 'Having a buffer so you don\'t have to borrow from a moneylender at high interest.' }
        ]
    },
    {
        id: '11',
        title: 'Diversification: The Thali',
        category: 'Strategy',
        shortDesc: 'Why you should never put all eggs in one basket.',
        icon: '🍱',
        cards: [
            { title: 'One is Risky', description: 'If you put all money in one company and it fails, you lose everything.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'The Power of Many', description: 'Mutual funds invest in 50-100 companies. This is called "Diversification".', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'Winners & Losers', description: 'If 2 companies do bad, but 48 do well, you still make a great profit.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'Different Types', description: 'Funds invest in IT, Banks, Pharma, and Factories. They don\'t all fail together.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'Peace of Mind', description: 'Diversification is the best way to sleep peacefully while your money grows.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Rural Wisdom', description: 'A Thali has rice, dal, veg, and curd. If the dal is spicy, the curd cools you down. It’s balanced!', illustration: <MutualFundFlowIllustration size={220} />, ruralExample: 'Like a farmer planting three different crops so that if one fails due to pests, the others survive.' }
        ]
    },
    {
        id: '12',
        title: 'Market Cycles: Monsoons',
        category: 'Strategy',
        shortDesc: 'Understanding the ups and downs.',
        icon: '🌦️',
        cards: [
            { title: 'Everything Changes', description: 'Markets have seasons. Sometimes it’s a "Bull Market" (Summer) where everything grows.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'The Bear Cold', description: 'Sometimes it’s a "Bear Market" (Winter) where everything looks frozen or down.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'Don’t Panic', description: 'Winter always leads to Spring. Dips are part of the journey.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'Buying Cheap', description: 'When markets are down, your monthly SIP buys MORE units. This is actually GOOD for you!', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Look Far Ahead', description: 'Don\'t check the price every day. Look at where the market will be in 10 years.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Rural Wisdom', description: 'No one sells their farm just because it didn\'t rain this month. They wait for the next season!', illustration: <SIPvsTradingIllustration size={220} />, ruralExample: 'Knowing that low crop prices today don\'t mean you should quit farming forever.' }
        ]
    },
    {
        id: '13',
        title: 'Avoiding Easy Money Scams',
        category: 'Awareness',
        shortDesc: 'Identifying "Double your money" traps.',
        icon: '🚫',
        cards: [
            { title: 'Too Good to be True', description: 'If someone says they will double your money in a month, they are lying. Period.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'The Fly-by-Night', description: 'Many "local schemes" take village money and disappear. Stay with regulated funds.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'SEBI Protection', description: 'Mutual funds are watched by the government (SEBI). It is very hard for them to run away.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'Real Growth', description: 'Real wealth takes time. There are no shortcuts. Shortcuts usually lead to a fall.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'Ask Questions', description: 'Always ask "How will you make this profit?". If there is no clear answer, run away.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'Rural Wisdom', description: 'A person promising to turn one bag of seeds into 100 bags overnight is a magician or a thief, not a farmer.', illustration: <SIPvsTradingIllustration size={220} />, ruralExample: 'Avoiding unregulated "Chit Funds" that offer too-high returns.' }
        ]
    },
    {
        id: '14',
        title: 'Retirement: Second Innings',
        category: 'Goals',
        shortDesc: 'Being independent in your old age.',
        icon: '👴',
        cards: [
            { title: 'The Sunset Years', description: 'One day you will want to rest. But expenses won\'t stop.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'Don’t Depend', description: 'Children have their own lives. Being financially independent is the greatest dignity.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'The Inflation Ghost', description: 'Healthcare costs rise fast for seniors. You need a large fund to cover it.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'Monthly Pension', description: 'You can create your own "pension" by withdrawing slowly from your SIP fund later.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Start at 30', description: 'If you start saving for retirement early, you only need a small amount to reach a huge退休金.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Rural Wisdom', description: 'It’s like building a solid stone house during your working years so you don\'t have to repair the roof when you are 70.', illustration: <MutualFundFlowIllustration size={220} />, ruralExample: 'Ensuring you have your own "Rent income" or "Wealth" so you are never a burden.' }
        ]
    },
    {
        id: '15',
        title: 'Power of Starting Early',
        category: 'Growth',
        shortDesc: 'Why even 5 years make a crore difference.',
        icon: '⏰',
        cards: [
            { title: 'The Early Bird', description: 'If Rahul starts at 20 and Amit starts at 30, Rahul will have DOUBLE the money with the SAME investment.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Compound Working Longer', description: 'The more time your money has, the more it multiplies. It\'s maths!', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Don\'t Wait for "Perfect"', description: 'People wait for more salary. It\'s better to start with ₹500 now than ₹5000 later.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Lost Opportunity', description: 'Every year you delay is a year of "magic growth" lost forever.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'Youth Advantage', description: 'Young people have the most valuable asset: TIME.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Rural Wisdom', description: 'Planting a tree today means your children get fruit. Planting it 10 years later means only your grandchildren do.', illustration: <SIPFlowIllustration size={220} />, ruralExample: 'Starting to save from the very first year of working.' }
        ]
    },
    {
        id: '16',
        title: 'Asset Allocation',
        category: 'Strategy',
        shortDesc: 'Mixing Gold, Cash, and Mutual Funds.',
        icon: '⚖️',
        cards: [
            { title: 'The Balance', description: 'Don\'t put all money in Mutual Funds. Keep some in bank, some in Gold.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'The Mix', description: 'A good mix keeps your life stable. Mutual Funds for growth, Cash for safety.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'Risk Appetite', description: 'If you are young, take more growth. If you are old, take more safety.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'Rebalancing', description: 'Once a year, check if your mix is still correct.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'Diversified Life', description: 'Being "Rich" is not just about one fund; it\'s about having a strong overall financial thali.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Rural Wisdom', description: 'A wise farmer has some cows, some goats, some land, and some grain. If the crop fails, the cow provides milk.', illustration: <MutualFundFlowIllustration size={220} />, ruralExample: 'Not selling all gold to buy land, or vice versa. Keeping a healthy mix.' }
        ]
    },
    {
        id: '17',
        title: 'The Discipline of the Farmer',
        category: 'Psychology',
        shortDesc: 'Learning patience from the land.',
        icon: '🏽‍🌾',
        cards: [
            { title: 'The Sowing Season', description: 'You sow seeds and wait. You don\'t dig them up every day to check if they grew.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Nature’s Pace', description: 'Wealth, like crops, has its own pace. You cannot force it to be faster.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Pests & Climate', description: 'Market dips are like pests. You deal with them, you don\'t burn the whole farm.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'Consistency', description: 'The farmer works every day. You must invest every month. No excuses.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Harvest Joy', description: 'The joy of harvest only comes to those who stayed during the heat of summer.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Rural Wisdom', description: 'Investing is not a lottery. It is a long-term farming of your money. Be a patient farmer.', illustration: <SIPFlowIllustration size={220} />, ruralExample: 'Respecting the time it takes for wealth to truly mature.' }
        ]
    },
    {
        id: '18',
        title: 'Tax Saving (ELSS)',
        category: 'Awareness',
        shortDesc: 'Saving tax while growing money.',
        icon: '📝',
        cards: [
            { title: 'Tax Burden', description: 'Income tax can eat a lot of your hard-earned salary.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'The ELSS Secret', description: 'Special funds called ELSS allow you to deduct up to ₹1.5 Lakhs from your taxable income.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'Dual Benefit', description: 'You save tax today AND your money grows like a regular mutual fund.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Lock-in Period', description: 'Your money is locked for 3 years. This is actually good as it forces you to be patient.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'Better than PPF?', description: 'Historically, ELSS has given much higher returns than traditional tax-saving options like PPF.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Rural Wisdom', description: 'It\'s like getting a subsidy on your seeds. You pay less now, and get a better crop later.', illustration: <MutualFundFlowIllustration size={220} />, ruralExample: 'Making sure your money is efficient and not wasted in taxes.' }
        ]
    },
    {
        id: '19',
        title: 'Goal: Buying Land/House',
        category: 'Goals',
        shortDesc: 'Building your own shelter.',
        icon: '🏡',
        cards: [
            { title: 'The Foundation', description: 'A house is the biggest dream for most Indians. It requires a lot of capital.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'The Down Payment', description: 'SIP can help you build the "down payment" so your bank loan is smaller and easier.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Long Timeline', description: 'Since you usually plan for a house over 5-10 years, equity funds are perfect.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Inflation in Land', description: 'Land prices rise fast. Your savings must rise faster to afford that dream plot.', illustration: <SIPvsTradingIllustration size={220} /> },
            { title: 'Stable Growth', description: 'Consistent SIPs provide a stable path toward the brick and mortar of your home.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Rural Wisdom', description: 'It\'s like collecting bricks one by one. Eventually, you have enough to build the wall.', illustration: <SIPFlowIllustration size={220} />, ruralExample: 'Planning specifically for land purchase without taking desperate loans.' }
        ]
    },
    {
        id: '20',
        title: 'Your First Step',
        category: 'Action',
        shortDesc: 'How to actually start.',
        icon: '🚀',
        cards: [
            { title: 'The KYC', description: 'All you need is an Aadhaar card and PAN card to get your "Know Your Customer" (KYC) done.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'Direct or Regular', description: 'You can invest through an app or through a local distributor who can guide you.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'Auto-Debit', description: 'The best way is to set up "Auto-debit" where money goes from bank to fund automatically on the 5th of every month.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Any Amount', description: 'Don\'t wait for a huge amount. Start with ₹500 today to build the habit.', illustration: <SIPFlowIllustration size={220} /> },
            { title: 'Stay Informed', description: 'Keep checking your progress over months, but don\'t panic over daily news.', illustration: <MutualFundFlowIllustration size={220} /> },
            { title: 'Rural Wisdom', description: 'The journeys of a thousand miles starts with a single step. Today, take that step!', illustration: <SIPFlowIllustration size={220} />, ruralExample: 'Starting your investment journey today with confidence.' }
        ]
    }
];

export const CATEGORIES = ['All', 'Basics', 'Concepts', 'Growth', 'Awareness', 'Goals', 'Comparison', 'Strategy', 'Planning', 'Psychology', 'Action'];
