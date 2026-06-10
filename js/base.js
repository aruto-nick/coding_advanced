
document.addEventListener('DOMContentLoaded', () => {
    const swiper = new Swiper('.swiper', {
      // 基本的な設定
      loop: true, // ループさせる
      speed:1000,//少しゆっくり
      autoplay:{//自動再生
        delay:1500,//1.5秒後に次のスライド
      },

    slidesPerView: 1 /* この行を追加 */,   

    // 画面幅ごとの設定
    breakpoints: {
        // 画面幅 768px 以上の場合
        768: {
        slidesPerView: 2,
        },
    },

      //ページネーション
      pagination: {
        el: '.swiper-pagination', // ページネーションの要素
        clickable: true, // クリック可能にする
      },

      //前後の矢印
      navigation: {
        nextEl: '.swiper-button-next', // 次へボタン
        prevEl: '.swiper-button-prev', // 前へボタン
      },
      
    });
});


// appearがスクロールに合わせて出現
document.querySelectorAll(".appear").forEach((el) => {
  gsap.fromTo(
    el,
    { y: 0, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 2.5,
      // スクロールトリガーの登録
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
        ease: "expo",
      },
    }
  );
});


