import { useState } from 'react';

export default function App() {
  const [options, setOptions] = useState<Record<number, string>>({
    1: '',
    2: '',
    3: '',
    4: '',
  });

  const handleChange = (id: number, value: string) => {
    setOptions((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-12 px-4 sm:px-8 font-sans">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-8">
        選択肢づくりアクティビティ
      </h1>

      <div className="bg-white p-6 sm:p-10 rounded-2xl shadow-lg w-full max-w-5xl flex flex-col md:flex-row gap-10 items-center border border-slate-200">
        {/* 左側: 問題画像 */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="/Gemini_Generated_Image_ktp3mgktp3mgktp3.png"
            alt="三角形の面積問題"
            className="max-w-full h-auto rounded-lg shadow-sm border border-slate-100"
          />
        </div>

        {/* 右側: 選択肢入力フォーム */}
        <div className="w-full md:w-1/2 flex flex-col space-y-6">
          <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 mb-2">
            <p className="text-indigo-900 font-medium">
              先生方で話し合いながら、ダミーの誤答（生徒が間違えやすい数値）と正解の数値を入力してください。
            </p>
          </div>

          <div className="space-y-4">
            {[1, 2, 3, 4].map((num) => (
              <div
                key={num}
                className="flex items-center space-x-4 p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors"
              >
                <span className="text-2xl font-bold text-slate-400 w-8 text-center">
                  {num}.
                </span>
                <input
                  type="number"
                  value={options[num]}
                  onChange={(e) => handleChange(num, e.target.value)}
                  className="flex-1 w-full max-w-[160px] text-2xl p-2 border-2 border-slate-300 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none text-right transition-all"
                  placeholder=""
                />
                <span className="text-2xl font-medium text-slate-600">cm²</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
