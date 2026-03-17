// console.log(lrc);

function parseLrc() {
  const lines = lrc.trim().split("\n");
  for (let i = 0; i < lines.length; i++) {
    let str = lines[i].split("]");
    let strTime = str[0].substring(1);
    const obj = {
      time: parseTime(strTime),
      word: str[1],
    };
    console.log(obj);
  }

  //   console.log(obj);
}
function parseTime(strTime) {
  let temp = strTime.split(":");
  //   console.log(+temp[0] * 60 + +temp[1]);
  return +temp[0] * 60 + +temp[1];
}
