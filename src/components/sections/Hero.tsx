import { motion } from 'framer-motion';
import { FiMail, FiGithub } from 'react-icons/fi';

export default function Hero() {
  return (
    <section className='min-h-screen flex flex-col justify-center items-center text-center p-12 bg-gradient-to-b from-indigo-600 to-purple-600 text-white'>
      <motion.h1
        className='text-5xl font-bold font-sans'
        whileHover={{ scale: 1.05 }}
      >
        Hai, saya <span className='block'>Riva</span>
      </motion.h1>

      <p className='mt-4 max-w-xl text-lg opacity-90'>
        Electronics Engineer • Backend Developer
      </p>

      <div className='mt-8 flex gap-4'>
        <a
          href="mailto:rivanugraha89@gmail.com"
          className='flex items-center gap-2 bg-teal-500 hover:bg-teal-600 px-6 py-3 rounded-lg font-semibold transition'
        >
          <FiMail size={20} />
          Hubungi Saya
        </a>
        <a href="https://github.com/VARR-git" target='_blank'
          className='flex items-center gap-2 border border-white/30 hover:bg-white/10 px-6 py-3 rounded-lg font-semibold transition'
        >
          <FiGithub size={20} />
          Github
        </a>
      </div>
    </section>
  );
}