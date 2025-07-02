import React from 'react';
import './index.scss';
import {
  AiOutlineMail,
  CaptchaIcon,
  FiLock,
  GoPerson,
  LuEye,
  TiTick,
} from '@/assets/icons/index';
import { GreenTick } from '@/components';

const Registration: React.FC = () => {
  return (
    <div className="registration-container">
      <div className="registration-box">
        <h2>Become a Part of DTCH Platform</h2>
        <div className="input-group with-margin">
          <label>Email Address</label>
          <div className="input-box ">
            <AiOutlineMail color="grey" />
            <input placeholder="Enter your email address" />
            <GreenTick />
          </div>
        </div>
        <div className="input-group with-margin">
          <label>Password</label>
          <div className="input-box">
            <FiLock color="grey" />
            <input placeholder="Create a strong password" />
            <LuEye color="grey" fontSize={20} />
          </div>
        </div>

        <div className="password-input-checklist">
          <p>Password must contains: </p>
          <div className="checklist-content">
            <div>
              <div className="checklist-item">
                <TiTick color="green" fontSize={25} fontWeight={100} /> Minimum
                12 characters
              </div>
              <div className="checklist-item">
                <TiTick color="green" fontSize={25} fontWeight={100} /> Minimum
                12 characters
              </div>
              <div className="checklist-item">
                <TiTick color="green" fontSize={25} fontWeight={100} /> Minimum
                12 characters
              </div>
            </div>
            <div>
              <div className="checklist-item">
                <TiTick color="green" fontSize={25} fontWeight={100} /> Minimum
                12 characters
              </div>
              <div className="checklist-item">
                <TiTick color="green" fontSize={25} fontWeight={100} /> Minimum
                12 characters
              </div>
            </div>
          </div>
        </div>
        <div className="personal-detail">
          <div className="input-group with-margin">
            <label>First Name</label>
            <div className="input-box">
              <GoPerson color="grey" />
              <input placeholder="First Name" />
            </div>
          </div>
          <div className="input-group with-margin">
            <label>Last Name</label>
            <div className="input-box">
              <input placeholder="Last Name" />
            </div>
          </div>
        </div>

        <div className="personal-detail">
          <div className="input-group with-margin">
            <label>Mobile Number</label>
            <div className="input-box">
              <FiLock color="grey" />
              <input placeholder="Create a strong password" />
              <LuEye color="grey" fontSize={20} />
            </div>
          </div>
        </div>

        <div className="captcha-container">
          <div className="captcha-heading">
            <p>Captcha Code </p>
            <img src={CaptchaIcon} alt="" />
          </div>
          <div className="captcha-code-input">
            <div className="input-group">
              <div className="input-box">
                <input placeholder="Enter the code shown above" />
              </div>
            </div>
          </div>
          <div className="captcha-button-group">
            <button className="verify">Verify</button>
            <button className="new-code">New Code</button>
          </div>
        </div>
        <div className="help-text">
          <p>Can't read the code? Click 'New Code'</p>
        </div>

        <div className="submit-container">
          <button className="verify">Continue to verify</button>
        </div>
      </div>
    </div>
  );
};

export default Registration;
