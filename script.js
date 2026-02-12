const jokes = [
  // 小猫冷笑话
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
  // 小白兔冷笑话
  "小白兔去买胡萝卜，老板问：要几根？小白兔说：一根。老板问：一根够吗？小白兔说：够啊，我是一只兔子，又不是一匹马。",
  "小白兔去理发店，理发师问：要什么发型？小白兔说：剪成跟我一样的。理发师看了看它：您本来就是秃的。",
  "小白兔问妈妈：妈妈，我们为什么要吃胡萝卜？妈妈说：因为胡萝卜有营养。小白兔说：那为什么我们不能吃草？妈妈：……因为我们是兔子。",
  "小白兔和小灰兔赛跑，小白兔赢了。小灰兔问：你怎么跑这么快？小白兔说：因为我穿了白鞋，显瘦，跑起来轻。",
  "小白兔去医院，医生问：怎么了？小白兔说：我牙疼。医生看了看：你牙齿挺白的啊。小白兔：对啊，所以我牙疼——白疼。",
  "小白兔去应聘，面试官问：你有什么特长？小白兔说：我耳朵长。面试官：……",
  "小白兔和小乌龟赛跑，小白兔睡着了，小乌龟赢了。第二年又比，小白兔一路狂奔，结果还是小乌龟赢。因为小白兔跑错方向了。",
  "小白兔问长颈鹿：你的脖子为什么这么长？长颈鹿说：为了吃高处的树叶。小白兔说：那你的腿为什么也这么长？长颈鹿：……为了配合脖子。",
  "小白兔过生日，朋友送了一筐胡萝卜。小白兔说：谢谢，但我想要蛋糕。朋友说：兔子不吃蛋糕。小白兔：可今天是我生日啊！",
  "小白兔去买衣服，试了一件白毛衣。店员说：您穿这件真好看！小白兔说：废话，我本来就是白的。"
];

const jokeText = document.getElementById("jokeText");
const jokeBtn = document.getElementById("jokeBtn");
const crazyBtn = document.getElementById("crazyBtn");
const calmBtn = document.getElementById("calmBtn");
const floatingJokes = document.getElementById("floatingJokes");

let lastIndex = -1;
let crazyInterval = null;
const FLOATING_COUNT = 8;

function getRandomJoke() {
  let index = Math.floor(Math.random() * jokes.length);
  while (jokes.length > 1 && index === lastIndex) {
    index = Math.floor(Math.random() * jokes.length);
  }
  lastIndex = index;
  return jokes[index];
}

jokeBtn.addEventListener("click", function () {
  jokeText.style.opacity = "0";
  setTimeout(function () {
    jokeText.textContent = getRandomJoke();
    jokeText.style.opacity = "1";
  }, 200);
});

function startCrazy() {
  document.body.classList.add("crazy-mode");
  const text = jokeText.textContent;
  floatingJokes.innerHTML = "";
  for (let i = 0; i < FLOATING_COUNT; i++) {
    const el = document.createElement("div");
    el.className = "floating-joke";
    el.textContent = text;
    el.style.left = Math.random() * 90 + "%";
    el.style.top = Math.random() * 90 + "%";
    floatingJokes.appendChild(el);
  }
  crazyInterval = setInterval(function () {
    const els = floatingJokes.querySelectorAll(".floating-joke");
    els.forEach(function (el) {
      el.style.left = Math.random() * 85 + "%";
      el.style.top = Math.random() * 85 + "%";
    });
  }, 150);
}

function stopCrazy() {
  document.body.classList.remove("crazy-mode");
  clearInterval(crazyInterval);
  crazyInterval = null;
  floatingJokes.innerHTML = "";
}

crazyBtn.addEventListener("click", startCrazy);
calmBtn.addEventListener("click", stopCrazy);
