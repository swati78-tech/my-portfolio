import SectionHeading from '@/components/Helper/SectionHeading';
import { highlights, stats } from '@/data';
import Image from 'next/image';

const About = () => {
  return (
    <div id="about" className="py-16 lbg-gray-100 dark:bg-gray-900">
      {/* Section heading */}
      <SectionHeading
        title1="About"
        title2="Me"
        description="Get to know the developer behind the code"
      />
      <div className="grid w-[80%] mx-auto lg:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <div className="relative">
          <div className="aspect-square rounded-2x1 overflow-hidden p-2">
            <Image
              src={'/images/profile-photo.jpg'}
              alt="profile"
              width={700}
              height={700}
              className="w-full h-full object-center rounded-xl"
            />
          </div>
        </div>
        {/* Content */}
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold">
            A passionate developer who loves to create
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            I'm a Frontend Engineer with over 4.5+ years of experience
            building web applications. My journey started with curiosity about
            how websites work, and it has evolved into a passion for creating
            seamless, high-performance user experiences that people interact with every day.
          </p>
          <p className="text-muted-foreground leading-relaxed">
           I’ve worked on large-scale products at companies like Tata Neu, Nielsen Media, and Edusmart, where I contributed to frontend architecture, performance optimization, reusable component systems, and product-driven features. I enjoy solving frontend challenges, improving user experiences, and continuously learning new technologies to build better and more impactful products.
          </p>
          {/* Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            {highlights.map((item) => {
              return (
                <div
                  key={item.text}
                  className="flex items-center gap-3 text-sm"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-blue-500" />{' '}
                  </div>
                  <span className="text-muted-foreground">{item.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {/* stats */}
      <div className="mt-16 w-[80%] mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            return (
              <div
                key={stat.label}
                className="bg-white dark:bg-gray-800 shadow rounded-2xl p-6 text-center border border-slate-200 dark:border-slate-700"
              >
                <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default About;
