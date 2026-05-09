export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="px-6 pt-20 pb-16 text-center bg-gradient-to-b from-pink-600 to-black">
        <h1 className="text-5xl font-black leading-tight">
          BAR SATO
        </h1>

        <p className="mt-6 text-lg text-white/80">
          笑って、飲んで、忘れられない夜へ。
        </p>

        <button className="mt-8 rounded-full bg-pink-500 px-8 py-4 text-lg font-bold hover:bg-pink-400">
          ご予約はこちら
        </button>
      </section>

      <section className="px-6 py-14">
        <h2 className="text-3xl font-bold">ABOUT</h2>

        <p className="mt-5 leading-8 text-white/70">
          初めての方でも安心して楽しめる、
          高級感と派手さを兼ね備えたオカマバー。
          華やかなキャストと特別な夜をお楽しみください。
        </p>
      </section>

      <section className="px-6 py-14 bg-white text-black">
        <h2 className="text-3xl font-bold">SYSTEM</h2>

        <div className="mt-6 space-y-4">
          <div className="flex justify-between border-b pb-3">
            <span>セット料金</span>
            <span>¥3,000〜</span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span>飲み放題</span>
            <span>あり</span>
          </div>

          <div className="flex justify-between">
            <span>営業時間</span>
            <span>20:00〜LAST</span>
          </div>
        </div>
      </section>

      <section className="px-6 py-14">
        <h2 className="text-3xl font-bold">SHOP INFO</h2>

        <div className="mt-6 space-y-4 text-white/80">
          <p>住所：秘密基地</p>
          <p>TEL：000-0000-0000</p>
          <p>Instagram：@bar_Sato</p>
        </div>
      </section>
    </main>
  );
}