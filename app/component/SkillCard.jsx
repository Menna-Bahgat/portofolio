"use client";

import styled from "styled-components";
import Image from "next/image";
import { motion } from "framer-motion";

const SkillCard = ({ title, description, icon, percentage = 90, color = "orange", delay = 0 }) => {
  return (
    <StyledWrapper>
      <motion.div
        className="notification"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }} 
        transition={{ duration: 0.6, delay }}
      >
        <div className="notiglow" />
        <div className="notiborderglow" />
        <div className="iconWrapper">
          <Image src={icon} alt={title} width={40} height={40} className="imagelogo" />
          <div className="notititle">{title}</div>
        </div>
        <div className="proficiency">
          <span>Proficiency</span>
          <span className="percent">{percentage}%</span>
        </div>

        <div className="progressBar">
          <motion.div
            className="progress"
            initial={{ width: 0 }}
            whileInView={{ width: `${percentage}%` }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, delay }}
            style={{ backgroundColor: color }}
          />
        </div>

        <div className="notibody">{description}</div>
      </motion.div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .notification {
    display: flex;
    flex-direction: column;
    position: relative;
    width: 18rem;
    // background: #29292c;
    background: #000000;
    background: linear-gradient(0deg, rgba(0, 0, 0, 1) 0%, rgba(62, 73, 97, 1) 100%);
    border-radius: 1rem;
    overflow: hidden;
    font-family: sans-serif;
    font-size: 16px;
    padding-bottom: 1rem;
    --color: white;
  }

  .iconWrapper {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 1rem 1.25rem 0.2rem 1.25rem;
    position: relative;
    z-index: 5;
  }

  .notititle {
    color: var(--color);
    font-weight: 600;
    font-size: 1.1rem;
    transition: transform 0.3s ease;
  }

  .notification:hover .notititle {
    transform: translateX(0.15rem);
  }

  .notibody {
    color: #99999d;
    padding: 0 1.25rem 1rem 1.25rem;
    transition: transform 0.3s ease;
    z-index: 5;
  }

  .notification:hover .notibody {
    transform: translateX(0.25rem);
  }

  .proficiency {
    display: flex;
    justify-content: space-between;
    font-size: 0.9rem;
    margin: 0.5rem 1.25rem;
    color: #cbd5e1;
  }

  .percent {
    color: orange;
    font-weight: 600;
  }

  .progressBar {
    width: 80%;
    height: 8px;
    background: #1e293b;
    border-radius: 10px;
    overflow: hidden;
    margin: 0 1.25rem 1rem 1.25rem;
  }

  .progress {
    height: 100%;
    border-radius: 10px;
  }

  .notiglow,
  .notiborderglow {
    position: absolute;
    width: 20rem;
    height: 20rem;
    transform: translate(-50%, -50%);
    background: radial-gradient(circle closest-side at center, white, transparent);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .notiglow {
    z-index: 3;
  }

  .notiborderglow {
    z-index: 1;
  }

  .notification:hover .notiglow,
  .notification:hover .notiborderglow {
    opacity: 0.1;
  }
`;

export default SkillCard;
