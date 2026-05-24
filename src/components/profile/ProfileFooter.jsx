import {
  FaInstagram,
  FaFacebook,
  FaLinkedin,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

function ProfileFooter() {
  const footerLinks = [
    {
      title: "PROPERTY",
      links: [
        {
          label: "Property Category",
          href: "",
        },
        {
          label: "Testimony",
          href: "",
        },
        {
          label: "Download App",
          href: "",
        },
      ],
    },

    {
      title: "ABOUT",
      links: [
        {
          label: "About Us",
          href: "",
        },
        {
          label: "News and Events",
          href: "",
        },
        {
          label: "Careers",
          href: "",
        },
      ],
    },

    {
      title: "CONTACTS",
      links: [
        {
          label: "Contact Us",
          href: "",
        },
        {
          label: "FAQ",
          href: "",
        },
        {
          label: "Send Feedback",
          href: "",
        },
        {
          label: "Socials",
          href: "",
        },
      ],

      socials: [
        FaFacebook,
        FaLinkedin,
        FaXTwitter,
        FaInstagram,
      ],
    },
  ];
  
  return (
    <footer className="mt-10 bg-white px-10 pt-20 pb-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-4">
        <div>
          <h2 className="text-5xl font-bold">
            LOGO
          </h2>

          <p className="mt-8 text-lg text-gray-500">
            Nam posuere accumsan
            porta. Integer id orci sed
            ante tincidunt tincidunt.
          </p>
        </div>

        {footerLinks.map((section) => (
          <div key={section.title}>
            <h3 className="text-2xl font-bold">
              {section.title}
            </h3>

            <div className="mt-8 space-y-5 text-gray-500">
              {section.links.map((link) => (
                <p
                  key={link.label}
                  className="cursor-pointer transition hover:text-black"
                >
                  {link.label}
                </p>
              ))}
            </div>

            {section.socials && (
              <div className="mt-5 flex gap-4 text-2xl">
                {section.socials.map(
                  (Icon, index) => (
                    <Icon
                      key={index}
                      className="cursor-pointer transition hover:scale-110"
                    />
                  )
                )}
              </div>
            )}
          </div>
        ))}

        <div>
          <p className="text-gray-500">
            © LOGO 2022
          </p>
        </div>
      </div>
    </footer>
  );
}

export default ProfileFooter;