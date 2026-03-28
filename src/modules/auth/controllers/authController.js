const User = require('../../../models/User');
const { generateToken } = require('../../../middleware/auth');

class AuthController {
  // 登录
  async login(req, res) {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ success: false, message: '请输入用户名和密码' });
      }
      
      const user = await User.findOne({ username });
      
      if (!user) {
        return res.status(401).json({ success: false, message: '用户名或密码错误' });
      }
      
      if (user.status !== 'active') {
        return res.status(401).json({ success: false, message: '账号已被禁用' });
      }
      
      const isMatch = await user.comparePassword(password);
      
      if (!isMatch) {
        return res.status(401).json({ success: false, message: '用户名或密码错误' });
      }
      
      // 更新最后登录时间
      user.lastLogin = new Date();
      await user.save();
      
      const token = generateToken(user._id);
      
      res.json({
        success: true,
        data: {
          token,
          user: {
            id: user._id,
            username: user.username,
            name: user.name,
            role: user.role,
            department: user.department
          }
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // 获取当前用户信息
  async me(req, res) {
    try {
      const user = await User.findById(req.user.id);
      res.json({
        success: true,
        data: {
          id: user._id,
          username: user.username,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          department: user.department
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // 修改密码
  async changePassword(req, res) {
    try {
      const { oldPassword, newPassword } = req.body;
      
      const user = await User.findById(req.user.id);
      const isMatch = await user.comparePassword(oldPassword);
      
      if (!isMatch) {
        return res.status(400).json({ success: false, message: '原密码错误' });
      }
      
      user.password = newPassword;
      await user.save();
      
      res.json({ success: true, message: '密码修改成功' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // 创建用户（管理员）
  async createUser(req, res) {
    try {
      const { username, password, name, email, phone, role, department } = req.body;
      
      const existingUser = await User.findOne({ username });
      if (existingUser) {
        return res.status(400).json({ success: false, message: '用户名已存在' });
      }
      
      const user = await User.create({
        username,
        password,
        name,
        email,
        phone,
        role,
        department
      });
      
      res.status(201).json({
        success: true,
        data: {
          id: user._id,
          username: user.username,
          name: user.name,
          role: user.role
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // 获取用户列表
  async getUsers(req, res) {
    try {
      const users = await User.find({ status: 'active' }).select('-password');
      res.json({ success: true, data: users });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = new AuthController();
