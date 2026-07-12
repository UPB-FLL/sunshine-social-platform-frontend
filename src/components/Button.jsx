import React from 'react';
import { motion } from 'framer-motion';
import './Button.module.css';

const Button = ({
  children,
  variant = 'primary',
  size = 'medium',
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  ...props
}) => {
  const baseClasses = 'button font-semibold rounded-button transition-all duration-300';

  const variantClasses = {
    primary: 'button-primary bg-ocean text-white hover:bg-ocean-light',
    secondary: 'button-secondary bg-sunrise-orange text-white hover:bg-sunrise-yellow',
    outline: 'button-outline border-2 border-ocean text-ocean hover:bg-ocean hover:text-white',
  };

  const sizeClasses = {
    small: 'px-4 py-2 text-sm',
    medium: 'px-6 py-3 text-base',
    large: 'px-8 py-4 text-lg',
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`.trim();

  const buttonVariants = {
    initial: { scale: 1 },
    hover: { scale: 1.05, y: -2 },
    tap: { scale: 0.98 },
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      variants={buttonVariants}
      initial="initial"
      whileHover="hover"
      whileTap="tap"
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
