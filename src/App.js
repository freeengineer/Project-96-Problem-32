import {
  FolderIcon,
  HomeIcon,
  KeyIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import { createContext, useState, useContext } from "react";

// Aşağıdaki Header bileşeni, navigasyon menüsü ve kullanıcı avatarını içeren bir yan menü oluşturmaktadır.
// Ancak şu anda kimlik doğrulama (authentication) durumu için Context API kullanılmasına rağmen aktif olarak bağlanmamıştır.
// Amacınız kullanıcı yetkilendirmesi doğrultusunda menü elemanlarını dinamik hale getirmek ve Tailwind CSS ile gelişmiş stil eklemektir.

// ✅ AuthContext.Provider kullanarak bir kimlik doğrulama (authentication) durumu sağlayın ve yetkilendirilmiş/ yetkilendirilmemiş kullanıcıları ayırın.
// ✅ useContext(AuthContext) kullanarak kullanıcının giriş yapıp yapmadığını kontrol edin ve gösterilecek menü öğelerini buna göre ayarlayın.
// ✅ Kullanıcı giriş yapmışsa (isAuthenticated: true), authLinks listesini gösterin. Giriş yapmamışsa (isAuthenticated: false), unAuthLinks listesini gösterin.
// ✅ Kullanıcı giriş yapmamışsa, Avatar bileşeni hiç render edilmemeli (if (!isAuthenticated) return null;).
// ✅ Kullanıcı giriş yaptığında, menünün en altına "Çıkış Yap" (Logout) butonu ekleyin ve üzerine tıklandığında isAuthenticated durumunu değiştiren bir işlem tanımlayın.

// Bonus:
// ✨ Kullanıcı giriş yaptıysa, avatar resmine border-2 border-white ekleyerek belirgin hale getirin.
// ✨ Aktif olan menü öğesini Tailwind'in relative after:content after:absolute after:w-full after:h-[2px] after:bg-white after:bottom-0 tekniğini kullanarak vurgulayın.
// ✨ Menü elementlerinin üzerine gelindiğinde (hover:), her bir öğe hafifçe büyüsün ve opaklığı artsın (scale-105 opacity-100 transition-transform).
// ✨ dark mode desteği ekleyerek, koyu temada bg-gray-900 text-gray-300 gibi class'larda menüyü otomatik olarak ayarlayın.
// ✨ Eğer kullanıcı giriş yapmışsa, sağ üst köşeye küçük bir bildirim simgesi ekleyin (absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full).
// ✨ Küçük ekranlarda menüyü bir "hamburger menü" olarak gizleyin ve tıklandığında açılan bir mobil menü oluşturun (hidden md:flex ve absolute left-0 top-0 ile çalışın).

const AuthContext = createContext();

export default function Header() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <AuthContext.Provider value={{ isAuthenticated, setIsAuthenticated }}>
      <div className="flex flex-col h-screen w-full bg-indigo-600 dark:bg-gray-900 items-center">
        <nav className="flex flex-1 flex-col px-6 pt-6 overflow-y-auto w-full max-w-[1000px]">
          <ul role="list" className="flex flex-1 flex-col gap-y-7">
            <Links />
            <Avatar />
          </ul>
        </nav>
      </div>
    </AuthContext.Provider>
  );
}

function Links() {
  const { isAuthenticated, setIsAuthenticated } = useContext(AuthContext);

  const authLinks = [
    { name: "Dashboard", href: "#", icon: HomeIcon, count: "5", current: true },
    { name: "Team", href: "#", icon: UsersIcon, current: false },
    {
      name: "Projects",
      href: "#",
      icon: FolderIcon,
      count: "12",
      current: false,
    },
  ];
  const unAuthLinks = [
    { name: "Log in", href: "#", icon: KeyIcon, current: false },
  ];

  const linksToShow = isAuthenticated ? authLinks : unAuthLinks;

  return (
    <li>
      <ul role="list" className="-mx-2 space-y-1">
        {linksToShow.map((item) => (
          <li key={item.name}>
            {item.name === "Log in" ? (
              <button
                onClick={() => setIsAuthenticated(true)}
                className="w-full text-left text-indigo-200 hover:text-white hover:bg-indigo-700 group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold"
              >
                <item.icon
                  className="h-6 w-6 shrink-0 text-indigo-200 group-hover:text-white"
                  aria-hidden="true"
                />
                {item.name}
              </button>
            ) : (
              <a
                href={item.href}
                className={`group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold hover:opacity-100 ${
                  item.current
                    ? 'relative text-white after:content-[""] after:absolute after:w-full after:h-[2px] after:bg-white after:bottom-0'
                    : "text-indigo-200 dark:text-gray-300 hover:text-white hover:bg-indigo-700"
                }`}
              >
                <item.icon
                  className="h-6 w-6 shrink-0 text-indigo-200 group-hover:text-white"
                  aria-hidden="true"
                />
                {item.name}
                {item.count ? (
                  <span
                    className="ml-auto w-9 min-w-max whitespace-nowrap rounded-full bg-indigo-600 px-2.5 py-0.5 text-center text-xs font-medium leading-5 text-white ring-1 ring-inset ring-indigo-500"
                    aria-hidden="true"
                  >
                    {item.count}
                  </span>
                ) : null}
              </a>
            )}
          </li>
        ))}

        {isAuthenticated && (
          <li>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="w-full text-left text-indigo-200 hover:text-white hover:bg-indigo-700 group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold"
            >
              Çıkış Yap
            </button>
          </li>
        )}
      </ul>
    </li>
  );
}

function Avatar() {
  const { isAuthenticated } = useContext(AuthContext);

  if (!isAuthenticated) return null;

  return (
    <li className="-mx-6 mt-auto relative">
      <a
        href="#"
        className="flex items-center gap-x-4 px-6 py-3 text-sm font-semibold leading-6 text-white hover:bg-indigo-700"
      >
        <div className="relative">
          <Image
            className="h-8 w-8 rounded-full bg-indigo-700 border-2 border-white"
            src="/photo.png"
            alt="Tom Cook"
            width={32}
            height={32}
          />
          <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full"></span>
        </div>
        <span className="sr-only">Profiliniz</span>
        <span aria-hidden="true">Tom Cook</span>
      </a>
    </li>
  );
}
