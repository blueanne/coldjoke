import { useState, useRef, useEffect } from "react"
import { Laugh, Zap, Snowflake } from "lucide-react"
import { Button } from "./components/ui/button"
import { Card, CardContent } from "./components/ui/card"
import { cn } from "./lib/utils"

const jokes = [
  "小猫为什么不喜欢玩扑克？因为总会有人搞猫腻。",
  "小猫出门为什么要带伞？因为怕下雨变成落汤猫。",
  "小猫对小鱼说：我们做朋友吧。小鱼说：不行，你会吃了我。小猫说：不会的，我吃素。小鱼说：那你嘴里为什么有鱼腥味？",
  "小猫为什么总是歪着头？因为它想知道铲屎官在说什么。",
  "小猫考试得了零分，妈妈问为什么，小猫说：老师问的题我都会，但我写的答案老师看不懂——喵。",
  "小猫为什么喜欢晒太阳？因为它想把自己晒成橘猫，然后就可以理直气壮地胖了。",
  "小猫问妈妈：为什么我们有胡子？妈妈说：为了量老鼠洞。小猫说：那为什么老鼠没有胡子？妈妈：……",
  "小猫为什么不喜欢星期一？因为星期一铲屎官要上班，没人陪它睡懒觉。",
  "小猫盯着鱼缸看了半天，主人问：你在干嘛？小猫说：我在上数学课，数鱼。",
  "小猫对小狗说：你知道吗，我们猫有九条命。小狗说：那你岂不是可以死八次？小猫：不，我可以烦你九次。",
  "小白兔去买胡萝卜，老板问：要几根？小白兔说：一根。老板问：一根够吗？小白兔说：够啊，我是一只兔子，又不是一匹马。",
  "小白兔去理发店，理发师问：要什么发型？小白兔说：剪成跟我一样的。理发师看了看它：您本来就是秃的。",
  "小白兔问妈妈：妈妈，我们为什么要吃胡萝卜？妈妈说：因为胡萝卜有营养。小白兔说：那为什么我们不能吃草？妈妈：……因为我们是兔子。",
  "小白兔和小灰兔赛跑，小白兔赢了。小灰兔问：你怎么跑这么快？小白兔说：因为我穿了白鞋，显瘦，跑起来轻。",
  "小白兔去医院，医生问：怎么了？小白兔说：我牙疼。医生看了看：你牙齿挺白的啊。小白兔：对啊，所以我牙疼——白疼。",
  "小白兔去应聘，面试官问：你有什么特长？小白兔说：我耳朵长。面试官：……",
  "小白兔和小乌龟赛跑，小白兔睡着了，小乌龟赢了。第二年又比，小白兔一路狂奔，结果还是小乌龟赢。因为小白兔跑错方向了。",
  "小白兔问长颈鹿：你的脖子为什么这么长？长颈鹿说：为了吃高处的树叶。小白兔说：那你的腿为什么也这么长？长颈鹿：……为了配合脖子。",
  "小白兔过生日，朋友送了一筐胡萝卜。小白兔说：谢谢，但我想要蛋糕。朋友说：兔子不吃蛋糕。小白兔：可今天是我生日啊！",
  "小白兔去买衣服，试了一件白毛衣。店员说：您穿这件真好看！小白兔说：废话，我本来就是白的。",
]

function getRandomJoke(lastIndex) {
  let index = Math.floor(Math.random() * jokes.length)
  while (jokes.length > 1 && index === lastIndex) {
    index = Math.floor(Math.random() * jokes.length)
  }
  return index
}

const FLOATING_COUNT = 8

export default function App() {
  const [jokeIndex, setJokeIndex] = useState(-1)
  const [currentJoke, setCurrentJoke] = useState("点击下方按钮，随机获取一个冷笑话")
  const [fade, setFade] = useState(true)
  const [crazy, setCrazy] = useState(false)
  const floatingRef = useRef(null)
  const intervalRef = useRef(null)

  const handleNewJoke = () => {
    setFade(false)
    setTimeout(() => {
      const idx = getRandomJoke(jokeIndex)
      setJokeIndex(idx)
      setCurrentJoke(jokes[idx])
      setFade(true)
    }, 200)
  }

  const startCrazy = () => {
    setCrazy(true)
    document.body.classList.add("crazy-mode")
  }

  const stopCrazy = () => {
    setCrazy(false)
    document.body.classList.remove("crazy-mode")
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    if (floatingRef.current) {
      floatingRef.current.innerHTML = ""
    }
  }

  useEffect(() => {
    if (crazy && floatingRef.current) {
      const container = floatingRef.current
      container.innerHTML = ""
      for (let i = 0; i < FLOATING_COUNT; i++) {
        const el = document.createElement("div")
        el.className = "absolute text-base font-semibold text-white pointer-events-none z-50 max-w-[280px] leading-relaxed transition-all duration-150"
        el.style.textShadow = "0 0 10px rgba(0,0,0,0.5), 0 2px 4px rgba(0,0,0,0.3)"
        el.textContent = currentJoke
        el.style.left = Math.random() * 85 + "%"
        el.style.top = Math.random() * 85 + "%"
        container.appendChild(el)
      }
      intervalRef.current = setInterval(() => {
        const els = container.querySelectorAll("div")
        els.forEach((el) => {
          el.style.left = Math.random() * 85 + "%"
          el.style.top = Math.random() * 85 + "%"
        })
      }, 150)
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [crazy, currentJoke])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 sm:p-10">
      <header className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground flex items-center justify-center gap-2">
          <Laugh className="w-10 h-10 text-primary" strokeWidth={1.5} />
          冷笑话生成器
        </h1>
        <p className="mt-3 text-muted-foreground flex items-center justify-center gap-1.5">
          <Snowflake className="w-4 h-4" />
          慎点，会冷
        </p>
      </header>

      <div className={cn("w-full max-w-2xl transition-opacity", crazy && "opacity-25 pointer-events-none")}>
        <Card className="border-border/60 shadow-md">
          <CardContent className="pt-8 pb-8 px-6 sm:px-10 min-h-[200px] flex items-center justify-center">
            <p
              className={cn(
                "text-center text-foreground/90 leading-relaxed transition-opacity duration-200",
                fade ? "opacity-100" : "opacity-0"
              )}
            >
              {currentJoke}
            </p>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-3 mt-5">
          <Button
            onClick={handleNewJoke}
            className="flex-1 h-12 text-base bg-primary hover:bg-primary/90"
            size="lg"
          >
            来个笑话
          </Button>
          <Button
            onClick={startCrazy}
            variant="outline"
            className="flex-1 h-12 text-base gap-2 border-destructive/50 text-destructive hover:bg-destructive/10"
            size="lg"
          >
            <Zap className="w-5 h-5" />
            一键发疯
          </Button>
        </div>
      </div>

      {crazy && (
        <Button
          onClick={stopCrazy}
          variant="secondary"
          className="fixed top-5 right-5 z-[100] shadow-lg gap-2 bg-white hover:bg-gray-50 text-emerald-600 border border-emerald-200"
          size="lg"
        >
          <Snowflake className="w-5 h-5" />
          冷静点
        </Button>
      )}

      <div
        ref={floatingRef}
        className="fixed inset-0 pointer-events-none overflow-hidden z-50"
        aria-hidden
      />
    </div>
  )
}
