import {isUnderDir} from '../src/isUnderDir';
import {posix, win32} from 'node:path';
import {expect, it} from 'bun:test';

it('posix（既定）：配下と自身は通り、外・親・兄弟は弾く', ()=> {
	const d = '/app/out/renderer';
	expect(isUnderDir(d, '/app/out/renderer')).toBe(true);
	expect(isUnderDir(d, '/app/out/renderer/index.html')).toBe(true);
	expect(isUnderDir(d, '/app/out/renderer/a/b.js')).toBe(true);
	expect(isUnderDir(d, '/app/out')).toBe(false);
	expect(isUnderDir(d, '/app/out/renderer2/x')).toBe(false);	// 接頭辞が同じだけの兄弟
	expect(isUnderDir(d, '/etc/passwd')).toBe(false);
	expect(isUnderDir(d, posix.resolve(d, '../secret'))).toBe(false);
});

it('Windows流儀（\\区切り・ドライブ）でも判定できる', ()=> {
	const d = 'C:\\game\\out\\renderer';
	expect(isUnderDir(d, 'C:\\game\\out\\renderer', win32)).toBe(true);
	expect(isUnderDir(d, win32.resolve(d, 'index.html'), win32)).toBe(true);
	expect(isUnderDir(d, win32.resolve(d, 'a\\b.js'), win32)).toBe(true);
	expect(isUnderDir(d, 'C:\\game\\out\\renderer2\\x', win32)).toBe(false);
	expect(isUnderDir(d, win32.resolve(d, '..\\secret'), win32)).toBe(false);
	expect(isUnderDir(d, 'D:\\other\\x', win32)).toBe(false);	// 別ドライブ（relativeが絶対パスを返す）
});
