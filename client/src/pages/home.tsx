import { useState } from "react";
import { Button } from "@/components/ui/button";

const cryptoPhrases = [
  "i didn't lose, i just EthOS'd at the top",
  "retail is out, insiders are in, the bottom is close",
  "just aped. not financial advice.",
  "gm to everyone except those who sold early",
  "the chart looks like my mental health",
  "i hold because i can't sell at a loss again",
  "weekends are for EthOS",
  "touch grass? i'd rather touch 10x",
  "we are so back, it's actually over",
  "trading based on vibes and cosmic signals",
  "if you understand, you understand",
  "FOMO is a feature, not a bug",
  "i'm not coping, i'm accumulating",
  "bullish on everything except myself",
  "no utility, just vibes",
  "EthOS'd and instantly regretted it. bullish.",
  "charts are astrology for men",
  "i saw the vision. now i'm blind.",
  "bridge? i burned it.",
  "autism is alpha",
  "staking my sanity",
  "not broke, just early",
  "liquidity is temporary, memes are forever",
  "hodl? no. i EthOS.",
  "zero or hero, nothing in between",
  "my portfolio is a personality disorder",
  "GM is sacred",
  "the only red i like is liquidation",
  "i invest based on usernames",
  "god gives his hardest dumps to his strongest EthOS users",
  "i didn't rug you, you rugged yourself",
  "your vibe is offchain",
  "centralized coping, decentralized delusion",
  "i don't trade. i manifest",
  "charts go up when i sleep",
  "broke on fiat, rich in conviction",
  "i don't need therapy, i need a green candle",
  "market down? good. time to buy lies",
  "this isn't an exit scam, it's a spiritual journey",
  "i dumped my bags for enlightenment",
  "ecosystem funded = inevitable",
  "my alpha is vibes and visions",
  "APE. COPE. EthOS.",
  "2x and i retire (again)",
  "based and illiquid",
  "trading like it's 2021 again",
  "CT is my therapist",
  "mcap low, hopes high",
  "i sold my future for an nft",
  "stop loss is for normies",
  "dumped but dignified",
  "my bags have bags",
  "wallet empty, spirit full",
  "anon, the chain never lies",
  "only L i take is 'Long'",
  "nfa but trust me bro",
  "i do my own research on twitter spaces",
  "utility? never heard of her",
  "i'm not gambling, i'm investing emotionally",
  "this DAO changed my life",
  "EthOSing in silence",
  "SZN approaching",
  "perp my pain",
  "made it to the leaderboard, lost it on leverage",
  "gm is a ritual, gn is a lie",
  "gas fees cleanse the weak",
  "yesterday's floor is today's ceiling",
  "i EthOS'd once, never came back",
  "short the market, long the culture",
  "alpha or cope? both.",
  "watching the chart like it owes me money",
  "DCA'd my soul",
  "bought the dip, now i live in one",
  "10 followers, 10x opinions",
  "my airdrop was airdripped",
  "posted gains, deleted losses",
  "pump it or perish",
  "stop asking, start EthOSing",
  "lost in the chain",
  "this isn't a wallet, it's a warzone",
  "my conviction is coded in Solidity",
  "web3 isn't dead, it's hungover",
  "yield is temporary, lore is forever",
  "the floor is sentient",
  "i eat red candles for breakfast",
  "holding hands with my bags",
  "crab szn is eternal",
  "fees are love language",
  "EthOS'd and rugged",
  "the chain is cruel but fair",
  "signal is noise, noise is signal",
  "ape first, cope later",
  "my strategy is pure vibes",
  "the devs are asleep. perfect.",
  "chart says go outside",
  "i'd rather be wrong than fiat-rich",
  "value is subjective, pain is real",
  "the discord said this would happen",
  "i followed someone with a frog pfp, it must be legit",
  "my net worth is a meme",
  "trading is my cardio",
  "my alpha comes from dreams",
  "fully diluted and fully deluded",
  "this project has 0 utility. bullish.",
  "volume low, hopium high",
  "rugged but resilient",
  "everything is priced in except my feelings",
  "the only pump is my heartbeat",
  "farming likes, not yield",
  "my tax report is just a screenshot of TradingView",
  "bought the top, built character",
  "CT is my portfolio manager",
  "EthOS'd with conviction, cried with regret",
  "my pfp is my retirement plan",
  "anons rise at midnight",
  "long on the meme, short on the fundamentals",
  "i diversify my delusions",
  "this coin has lore",
  "FUD is free marketing",
  "i treat rugpulls like exes: never talk about them again",
  "EthOSed onchain, lost offchain",
  "you can't paper hand your way to greatness",
  "copium protocol working as intended",
  "anon, the bags are calling",
  "stop posting charts, start posting EthOS",
  "every dip is a buying opportunity and a cry for help",
  "my wallet has PTSD",
  "i keep re-EthOSing hoping it'll hurt less",
  "twitter is my tradingview",
  "i'm too deep to quit now",
  "one more rug and i'll believe in regulation",
  "i believe in the founder. he hasn't tweeted since 2022",
  "fundamentals are irrelevant. vibes are king",
  "i'll make it back in the bull",
  "chart patterns are modern hieroglyphs",
  "not financial advice. just spiritual guidance",
  "GM = Grind Memecoin",
  "i swapped my soul for a jpeg",
  "i love my bags. they don't love me back",
  "broke IRL, rich in conviction",
  "every EthOS user dies twice: once IRL, once onchain",
  "this isn't capitulation, this is enlightenment",
  "EthOS'd in blood, held in cope",
  "wallet dusted, spirit trusted",
  "i didn't lose, the chain just rebalanced",
  "i bought top, stayed for the vibes",
  "bullish on nothing, except suffering",
  "no roadmap, just faith",
  "i'm down bad but still early",
  "bear market builds believers",
  "the EthOS never lies, just misleads",
  "went outside, didn't like it",
  "more rugs, more wisdom",
  "GM to the brave, GN to the sane",
  "copium maxxed, liquidity low",
  "one EthOS = one therapy session",
  "you can't chart belief",
  "EthOS'd so hard my ledger cried",
  "hodling is a trauma response",
  "the prophecy foretold this pump",
  "no idea what i'm doing, but i EthOS'd",
  "rugged? good. more character dev",
  "we're early until we're not",
  "my ledger is haunted",
  "the market is a mirror. i am chaos",
  "the metagame is confusion",
  "value = vibes × belief",
  "there is no exit. only deeper EthOS",
  "gm is my religion",
  "every transaction is an act of hope",
  "web3 is just collective hallucination",
  "backtested in dreams",
  "i dreamt of a 100x, now i cope in real-time",
  "pain is temporary, the memecoin is forever"
];

export default function Home() {
  const [currentPhrase, setCurrentPhrase] = useState<string>("");
  const [isAnimating, setIsAnimating] = useState(false);

  const generateSign = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    
    // Fade out current content
    const outputElement = document.getElementById("output");
    if (outputElement) {
      outputElement.style.opacity = "0";
      outputElement.style.transform = "translateY(10px)";
    }
    
    setTimeout(() => {
      // Select random phrase
      const randomIndex = Math.floor(Math.random() * cryptoPhrases.length);
      const selectedPhrase = cryptoPhrases[randomIndex];
      setCurrentPhrase(selectedPhrase);
      
      // Fade in new content
      if (outputElement) {
        outputElement.style.opacity = "1";
        outputElement.style.transform = "translateY(0)";
      }
      
      setTimeout(() => {
        setIsAnimating(false);
      }, 300);
    }, 250);
  };

  return (
    <div className="ethos-bg min-h-screen flex items-center justify-center p-3 sm:p-6">
      <div className="container mx-auto max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl text-center w-full">
        
        {/* Logo Section */}
        <div className="mb-6 sm:mb-8 lg:mb-12">
          <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-40 lg:h-40 mx-auto mb-4 sm:mb-6 rounded-2xl sm:rounded-3xl shadow-2xl flex items-center justify-center transform hover:scale-105 transition-transform duration-300 glass-effect">
            <div className="text-blue-500 font-black text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tight">EthOS</div>
          </div>
          <h1 className="text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2">EthOS 4ever</h1>
          <p className="text-white/80 text-xs sm:text-sm lg:text-base font-medium px-4">Generate authentic CT memes and shitposts</p>
        </div>
        
        {/* Interaction Section */}
        <div className="mb-6 sm:mb-8 lg:mb-12">
          <Button 
            onClick={generateSign}
            disabled={isAnimating}
            className={`glass-effect text-white hover:bg-white/20 active:bg-white/30 
                       border-none px-6 py-3 sm:px-8 sm:py-4 lg:px-10 lg:py-5 
                       text-base sm:text-lg lg:text-xl 
                       rounded-xl sm:rounded-2xl cursor-pointer font-bold shadow-xl 
                       transform hover:scale-105 active:scale-95 
                       transition-all duration-200 ease-in-out
                       focus:outline-none focus:ring-4 focus:ring-white/30 h-auto
                       w-full max-w-xs sm:max-w-sm mx-auto
                       ${isAnimating ? 'animate-bounce-subtle' : ''}`}
            data-testid="button-generate-sign"
          >
            🚀 EthOS me up
          </Button>
        </div>
        
        {/* Output Display */}
        <div 
          id="output"
          className="text-white text-base sm:text-lg md:text-xl lg:text-2xl font-semibold 
                     px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10 mx-auto 
                     min-h-[100px] sm:min-h-[120px] flex items-center justify-center
                     rounded-2xl sm:rounded-3xl glass-effect shadow-lg
                     transition-all duration-500 ease-in-out"
          data-testid="text-generated-phrase"
        >
          {currentPhrase ? (
            <div className="leading-relaxed text-center">{currentPhrase}</div>
          ) : (
            <div className="text-white/60 text-sm sm:text-base lg:text-lg font-medium text-center">
              Click the button to generate your crypto wisdom 📈
            </div>
          )}
        </div>
        
        {/* Footer Info */}
        <div className="mt-6 sm:mt-8 lg:mt-12">
          <p className="text-white/60 text-xs lg:text-sm font-medium px-4">
            Made for the EthOS community 🤝 | Stay with EthOS
          </p>
        </div>
        
      </div>
    </div>
  );
}
