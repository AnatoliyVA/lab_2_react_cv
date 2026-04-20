import { useEffect, useState } from "react";

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 60000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
    
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-5 right-5 bg-blue-500 text-white px-4 py-2 rounded shadow-lg"
        >
          Написати нам
        </button>
      )}

      
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-xl w-[320px] text-black dark:text-white">

            <h3 className="text-lg font-semibold mb-4">
              Зворотній зв'язок
            </h3>

            <form action="https://formspree.io/f/xqegqonn" method="POST">
              <input
                type="text"
                name="name"
                placeholder="Ім’я"
                required
                className="w-full p-2 mb-3 rounded border dark:bg-slate-700"
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                className="w-full p-2 mb-3 rounded border dark:bg-slate-700"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Телефон"
                className="w-full p-2 mb-3 rounded border dark:bg-slate-700"
              />

              <textarea
                name="message"
                placeholder="Повідомлення"
                className="w-full p-2 mb-3 rounded border dark:bg-slate-700"
              />

              <button
                type="submit"
                className="w-full bg-blue-500 text-white p-2 rounded mb-2"
              >
                Відправити
              </button>
            </form>

            <button
              onClick={() => setIsOpen(false)}
              className="w-full bg-gray-400 text-white p-2 rounded"
            >
              Закрити
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default ContactForm;